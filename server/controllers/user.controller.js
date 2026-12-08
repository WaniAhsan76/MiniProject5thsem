import User from '../models/User.js';
import UserProgress from '../models/UserProgress.js';

// @desc    Get user public profile by username
// @route   GET /api/users/profile/:username
// @access  Public
export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .select('-password -emailVerificationToken -resetPasswordToken')
      .populate('achievements')
      .populate('problemsSolved', 'title slug difficulty pattern');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found',
      });
    }

    if (!user.isProfilePublic && (!req.user || req.user.id !== user._id.toString())) {
      return res.status(200).json({
        success: true,
        user: {
          fullName: user.fullName,
          username: user.username,
          avatar: user.avatar,
          isProfilePublic: false,
        },
      });
    }

    // Get user progress stats
    const progress = await UserProgress.findOne({ user: user._id });

    res.status(200).json({
      success: true,
      user,
      progress,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user full statistics
// @route   GET /api/users/stats
// @access  Private
export const getUserStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const progress = await UserProgress.findOne({ user: req.user.id });

    res.status(200).json({
      success: true,
      stats: {
        totalSolved: user.problemsSolved?.length || 0,
        totalAttempted: user.problemsAttempted?.length || 0,
        totalSubmissions: user.totalSubmissions,
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        points: user.points,
        dailyGoal: user.dailyGoal,
        solvedByDifficulty: progress?.solvedByDifficulty || { easy: 0, medium: 0, hard: 0 },
        solvedByPattern: progress?.solvedByPattern || {},
        weeklyActivity: progress?.weeklyActivity || [0, 0, 0, 0, 0, 0, 0],
        contributionCalendar: progress?.contributionCalendar || {},
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user avatar
// @route   PUT /api/users/avatar
// @access  Private
export const updateAvatar = async (req, res, next) => {
  try {
    const { avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { avatar },
      { new: true }
    );
    res.status(200).json({
      success: true,
      avatar: user.avatar,
    });
  } catch (error) {
    next(error);
  }
};
