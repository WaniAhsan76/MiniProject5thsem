import crypto from 'crypto';
import User from '../models/User.js';
import UserProgress from '../models/UserProgress.js';
import { sendVerificationEmail, sendPasswordResetEmail } from '../utils/email.js';

// @desc    Register a new student
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      password,
      educationLevel,
      collegeName,
      preferredLanguage,
      experienceLevel,
    } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    // Check if user already exists (also check dotless Gmail equivalent)
    const [localPart, domainPart] = normalizedEmail.split('@');
    const emailCandidates = [normalizedEmail];
    if (domainPart === 'gmail.com' || domainPart === 'googlemail.com') {
      emailCandidates.push(`${localPart.replace(/\./g, '')}@${domainPart}`);
    }

    const userExists = await User.findOne({ email: { $in: emailCandidates } });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists',
      });
    }

    // Create user
    const user = await User.create({
      fullName,
      email: normalizedEmail,
      password,
      educationLevel: educationLevel || 'undergraduate',
      collegeName: collegeName || '',
      preferredLanguage: preferredLanguage || 'python',
      experienceLevel: experienceLevel || 'beginner',
    });

    // Generate email verification token
    const verificationToken = user.getEmailVerificationToken();
    await user.save({ validateBeforeSave: false });

    // Initialize UserProgress record for student
    await UserProgress.create({
      user: user._id,
      solvedByDifficulty: { easy: 0, medium: 0, hard: 0 },
      weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
    });

    // Send verification email in background
    try {
      await sendVerificationEmail(user, verificationToken);
    } catch (emailErr) {
      console.warn('Could not send verification email:', emailErr.message);
    }

    const token = user.getSignedJwtToken();

    res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to DSA Hub.',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
        preferredLanguage: user.preferredLanguage,
        isEmailVerified: user.isEmailVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    // Find user by email including password field (with dotless Gmail fallback for legacy accounts)
    const normalizedEmail = email.trim().toLowerCase();
    const [localPart, domainPart] = normalizedEmail.split('@');
    const emailCandidates = [normalizedEmail];
    if (domainPart === 'gmail.com' || domainPart === 'googlemail.com') {
      emailCandidates.push(`${localPart.replace(/\./g, '')}@${domainPart}`);
    }

    const user = await User.findOne({ email: { $in: emailCandidates } }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Update last active
    user.lastActiveDate = new Date();
    await user.save({ validateBeforeSave: false });

    const token = user.getSignedJwtToken();

    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
        preferredLanguage: user.preferredLanguage,
        currentStreak: user.currentStreak,
        points: user.points,
        isEmailVerified: user.isEmailVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('achievements')
      .populate('problemsSolved', 'title slug difficulty');

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Forgot password - send reset email
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = async (req, res, next) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No user account found with that email',
      });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    try {
      await sendPasswordResetEmail(user, resetToken);
      res.status(200).json({
        success: true,
        message: 'Password reset link sent to your email address',
      });
    } catch (err) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save({ validateBeforeSave: false });
      return res.status(500).json({
        success: false,
        message: 'Email could not be sent. Please try again.',
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Reset password using token
// @route   PUT /api/auth/reset-password/:resetToken
// @access  Public
export const resetPassword = async (req, res, next) => {
  try {
    const resetPasswordToken = crypto
      .createHash('sha256')
      .update(req.params.resetToken)
      .digest('hex');

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset token',
      });
    }

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    const token = user.getSignedJwtToken();

    res.status(200).json({
      success: true,
      message: 'Password reset successful! You are now logged in.',
      token,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify email address
// @route   GET /api/auth/verify-email/:token
// @access  Public
export const verifyEmail = async (req, res, next) => {
  try {
    const emailVerificationToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex');

    const user = await User.findOne({
      emailVerificationToken,
      emailVerificationExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired verification token',
      });
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpire = undefined;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: 'Email verified successfully! Your account is fully active.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Google OAuth Login/Signup
// @route   POST /api/auth/google
// @access  Public
export const googleAuth = async (req, res, next) => {
  try {
    const { token: googleToken, email, name, avatar, googleId } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required for Google authentication',
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      // Create new user with Google details
      const randomPassword = crypto.randomBytes(16).toString('hex') + 'A1!';
      user = await User.create({
        fullName: name || email.split('@')[0],
        email,
        password: randomPassword,
        avatar: avatar || '',
        googleId: googleId || '',
        isEmailVerified: true,
      });

      await UserProgress.create({
        user: user._id,
        solvedByDifficulty: { easy: 0, medium: 0, hard: 0 },
      });
    } else if (!user.googleId && googleId) {
      user.googleId = googleId;
      if (avatar && !user.avatar) user.avatar = avatar;
      await user.save({ validateBeforeSave: false });
    }

    const token = user.getSignedJwtToken();

    res.status(200).json({
      success: true,
      message: 'Google login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile details
// @route   PUT /api/auth/update-profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const fieldsToUpdate = {
      fullName: req.body.fullName,
      bio: req.body.bio,
      collegeName: req.body.collegeName,
      educationLevel: req.body.educationLevel,
      preferredLanguage: req.body.preferredLanguage,
      experienceLevel: req.body.experienceLevel,
      dailyGoal: req.body.dailyGoal,
      isProfilePublic: req.body.isProfilePublic,
    };

    const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id).select('+password');

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password does not match',
      });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    next(error);
  }
};
