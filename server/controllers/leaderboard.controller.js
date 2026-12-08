import User from '../models/User.js';

// @desc    Get leaderboard rankings
// @route   GET /api/leaderboard/:timeframe (weekly, monthly, all-time, streaks)
// @access  Public
export const getLeaderboard = async (req, res, next) => {
  try {
    const { timeframe = 'all-time' } = req.params;
    let sortQuery = { points: -1 };

    if (timeframe === 'streaks') {
      sortQuery = { currentStreak: -1, longestStreak: -1 };
    } else if (timeframe === 'problems') {
      sortQuery = { 'problemsSolved.length': -1 };
    }

    const users = await User.find({ isProfilePublic: true })
      .select('fullName username avatar points currentStreak longestStreak problemsSolved')
      .sort(sortQuery)
      .limit(50);

    const rankings = users.map((user, idx) => ({
      rank: idx + 1,
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      avatar: user.avatar,
      points: user.points,
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      solvedCount: user.problemsSolved?.length || 0,
    }));

    res.status(200).json({
      success: true,
      timeframe,
      leaderboard: rankings,
    });
  } catch (error) {
    next(error);
  }
};
