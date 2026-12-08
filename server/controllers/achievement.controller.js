import Achievement from '../models/Achievement.js';
import User from '../models/User.js';

// @desc    Get all achievements
// @route   GET /api/achievements
// @access  Public (optional auth)
export const getAchievements = async (req, res, next) => {
  try {
    const achievements = await Achievement.find().sort({ requirement: 1 });

    let userEarnedIds = [];
    if (req.user) {
      const user = await User.findById(req.user.id);
      userEarnedIds = (user?.achievements || []).map((id) => id.toString());
    }

    const data = achievements.map((ach) => ({
      ...ach.toObject(),
      isUnlocked: userEarnedIds.includes(ach._id.toString()),
    }));

    res.status(200).json({
      success: true,
      achievements: data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's earned achievements
// @route   GET /api/achievements/user
// @access  Private
export const getUserAchievements = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate('achievements');
    res.status(200).json({
      success: true,
      achievements: user.achievements || [],
    });
  } catch (error) {
    next(error);
  }
};
