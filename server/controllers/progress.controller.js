import UserProgress from '../models/UserProgress.js';
import User from '../models/User.js';
import Problem from '../models/Problem.js';
import Pattern from '../models/Pattern.js';

// @desc    Get user's full progress tracking
// @route   GET /api/progress
// @access  Private
export const getProgress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    let progress = await UserProgress.findOne({ user: req.user.id });

    if (!progress) {
      progress = await UserProgress.create({ user: req.user.id });
    }

    const totalProblems = await Problem.countDocuments({ isPublished: true });
    const solvedCount = user.problemsSolved?.length || 0;

    res.status(200).json({
      success: true,
      data: {
        totalProblems,
        solvedCount,
        completionPercentage: totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0,
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        dailyGoal: user.dailyGoal || 3,
        points: user.points,
        totalSubmissions: user.totalSubmissions,
        solvedByDifficulty: progress.solvedByDifficulty,
        solvedByPattern: progress.solvedByPattern,
        weeklyActivity: progress.weeklyActivity,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get activity data for contribution calendar
// @route   GET /api/progress/activity
// @access  Private
export const getActivityCalendar = async (req, res, next) => {
  try {
    const progress = await UserProgress.findOne({ user: req.user.id });
    res.status(200).json({
      success: true,
      calendar: progress?.contributionCalendar || {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get weekly activity
// @route   GET /api/progress/weekly
// @access  Private
export const getWeeklyActivity = async (req, res, next) => {
  try {
    const progress = await UserProgress.findOne({ user: req.user.id });
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyData = (progress?.weeklyActivity || [0, 0, 0, 0, 0, 0, 0]).map(
      (count, idx) => ({
        day: days[idx],
        count,
      })
    );

    res.status(200).json({
      success: true,
      weekly: weeklyData,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get pattern-wise completion statistics
// @route   GET /api/progress/patterns
// @access  Private
export const getPatternWiseProgress = async (req, res, next) => {
  try {
    const progress = await UserProgress.findOne({ user: req.user.id });
    const patterns = await Pattern.find({ isPublished: true }).select('name slug totalProblems');

    const result = patterns.map((pat) => {
      const solved = progress?.solvedByPattern?.get(pat.slug) || 0;
      const total = pat.totalProblems || 1;
      return {
        name: pat.name,
        slug: pat.slug,
        solved,
        total,
        percentage: Math.min(100, Math.round((solved / total) * 100)),
      };
    });

    res.status(200).json({
      success: true,
      patterns: result,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Identify weakest patterns and recommend problems
// @route   GET /api/progress/recommendations
// @access  Private
export const getWeakPatternRecommendations = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const progress = await UserProgress.findOne({ user: req.user.id });
    const patterns = await Pattern.find({ isPublished: true });

    // Sort patterns by completion ascending (weakest first)
    const patternsWithScores = patterns.map((p) => {
      const solved = progress?.solvedByPattern?.get(p.slug) || 0;
      const total = p.totalProblems || 1;
      return { pattern: p, percentage: (solved / total) * 100 };
    });

    patternsWithScores.sort((a, b) => a.percentage - b.percentage);
    const weakestPatternIds = patternsWithScores.slice(0, 3).map((item) => item.pattern._id);

    const recommended = await Problem.find({
      pattern: { $in: weakestPatternIds },
      _id: { $nin: user.problemsSolved || [] },
      isPublished: true,
    })
      .populate('pattern', 'name slug')
      .limit(6);

    res.status(200).json({
      success: true,
      recommendations: recommended,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student daily goal target
// @route   PUT /api/progress/daily-goal
// @access  Private
export const updateDailyGoal = async (req, res, next) => {
  try {
    const { dailyGoal } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { dailyGoal: Number(dailyGoal) || 3 },
      { new: true }
    );

    res.status(200).json({
      success: true,
      dailyGoal: user.dailyGoal,
    });
  } catch (error) {
    next(error);
  }
};
