import User from '../models/User.js';
import Problem from '../models/Problem.js';
import Submission from '../models/Submission.js';
import Discussion from '../models/Discussion.js';

// @desc    Get admin platform overview stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
export const getAdminDashboard = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProblems = await Problem.countDocuments();
    const totalSubmissions = await Submission.countDocuments();
    const reportedDiscussions = await Discussion.countDocuments({ isReported: true });

    // Recent registrations
    const recentUsers = await User.find()
      .select('fullName email role createdAt problemsSolved')
      .sort({ createdAt: -1 })
      .limit(8);

    // Recent submissions
    const recentSubmissions = await Submission.find()
      .populate('user', 'fullName username')
      .populate('problem', 'title difficulty')
      .sort({ submittedAt: -1 })
      .limit(8);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalProblems,
        totalSubmissions,
        reportedDiscussions,
      },
      recentUsers,
      recentSubmissions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get paginated users list with search
// @route   GET /api/admin/users
// @access  Private/Admin
export const getUsers = async (req, res, next) => {
  try {
    const { search, role, page = 1, limit = 20 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } },
      ];
    }

    if (role && role !== 'All') {
      query.role = role;
    }

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user account (role or ban)
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
export const updateUser = async (req, res, next) => {
  try {
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: 'User account removed',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get submissions with filters
// @route   GET /api/admin/submissions
// @access  Private/Admin
export const getSubmissions = async (req, res, next) => {
  try {
    const { status, language, page = 1, limit = 25 } = req.query;
    const query = {};

    if (status && status !== 'All') query.status = status;
    if (language && language !== 'All') query.language = language;

    const total = await Submission.countDocuments(query);
    const submissions = await Submission.find(query)
      .populate('user', 'fullName username email')
      .populate('problem', 'title slug difficulty')
      .sort({ submittedAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      submissions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get platform analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getAnalytics = async (req, res, next) => {
  try {
    // Submissions distribution by status
    const statusCounts = await Submission.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Problems by difficulty
    const difficultyCounts = await Problem.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
    ]);

    // Submissions by language
    const languageCounts = await Submission.aggregate([
      { $group: { _id: '$language', count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        statusCounts,
        difficultyCounts,
        languageCounts,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reported discussions
// @route   GET /api/admin/reports
// @access  Private/Admin
export const getReports = async (req, res, next) => {
  try {
    const reports = await Discussion.find({ isReported: true })
      .populate('user', 'fullName email')
      .populate('problem', 'title slug');

    res.status(200).json({
      success: true,
      reports,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Resolve report (dismiss or delete)
// @route   PUT /api/admin/reports/:id
// @access  Private/Admin
export const resolveReport = async (req, res, next) => {
  try {
    const { action } = req.body; // 'dismiss' or 'delete'
    if (action === 'delete') {
      await Discussion.findByIdAndDelete(req.params.id);
    } else {
      await Discussion.findByIdAndUpdate(req.params.id, {
        isReported: false,
        reportReason: '',
      });
    }

    res.status(200).json({
      success: true,
      message: `Report ${action === 'delete' ? 'deleted' : 'dismissed'}`,
    });
  } catch (error) {
    next(error);
  }
};
