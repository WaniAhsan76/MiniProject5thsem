import Submission from '../models/Submission.js';
import Problem from '../models/Problem.js';
import User from '../models/User.js';
import UserProgress from '../models/UserProgress.js';
import Achievement from '../models/Achievement.js';
import { executeSingleTestCase, executeAllTestCases } from '../utils/judge0.js';

// Helper to check and award achievements
const checkAndAwardAchievements = async (user, userProgress) => {
  const allAchievements = await Achievement.find();
  const existingIds = (user.achievements || []).map((id) => id.toString());
  const newAwarded = [];

  for (const ach of allAchievements) {
    if (existingIds.includes(ach._id.toString())) continue;

    let qualifies = false;

    if (ach.category === 'problems') {
      qualifies = (user.problemsSolved?.length || 0) >= ach.requirement;
    } else if (ach.category === 'streak') {
      qualifies = (user.currentStreak || 0) >= ach.requirement || (user.longestStreak || 0) >= ach.requirement;
    } else if (ach.category === 'pattern') {
      const patternKey = ach.name.toLowerCase().split(' ')[0];
      const count = userProgress?.solvedByPattern?.get(patternKey) || 0;
      qualifies = count >= ach.requirement;
    }

    if (qualifies) {
      newAwarded.push(ach._id);
    }
  }

  if (newAwarded.length > 0) {
    await User.findByIdAndUpdate(user._id, {
      $push: { achievements: { $each: newAwarded } },
      $inc: { points: newAwarded.length * 50 },
    });
  }
};

// @desc    Run code against sample test cases (without saving permanent submission)
// @route   POST /api/submissions/run
// @access  Private
export const runCode = async (req, res, next) => {
  try {
    const { problemId, code, language, customInput } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        message: 'Code and language are required',
      });
    }

    let input = customInput || '';
    let expectedOutput = '';

    let problem = null;
    if (problemId) {
      problem = await Problem.findById(problemId);
      if (!customInput && problem && problem.testCases && problem.testCases.length > 0) {
        input = problem.testCases[0].input;
        expectedOutput = problem.testCases[0].expectedOutput;
      }
    }

    const result = await executeSingleTestCase(code, language, input, expectedOutput, { problem });

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit code against all test cases
// @route   POST /api/submissions
// @access  Private
export const submitCode = async (req, res, next) => {
  try {
    const { problemId, code, language } = req.body;
    const userId = req.user.id;

    if (!problemId || !code || !language) {
      return res.status(400).json({
        success: false,
        message: 'Problem ID, code, and language are required',
      });
    }

    const problem = await Problem.findById(problemId).populate('pattern');
    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    const testCases = problem.testCases && problem.testCases.length > 0
      ? problem.testCases
      : [{ input: '', expectedOutput: '', isHidden: false }];

    // Execute against all test cases
    const execResult = await executeAllTestCases(code, language, testCases, { problem });

    // Save submission record
    const submission = await Submission.create({
      user: userId,
      problem: problemId,
      code,
      language,
      status: execResult.status,
      runtime: execResult.runtime,
      memory: execResult.memory,
      testCasesPassed: execResult.passedCount,
      totalTestCases: execResult.totalCount,
      errorMessage: execResult.failedTestCase
        ? `Failed at test case ${execResult.failedTestCase.testCaseIndex}: Expected "${execResult.failedTestCase.expectedOutput}", got "${execResult.failedTestCase.actualOutput}"`
        : null,
    });

    // Update Problem stats
    await Problem.findByIdAndUpdate(problemId, {
      $inc: {
        totalSubmissions: 1,
        acceptedSubmissions: execResult.status === 'Accepted' ? 1 : 0,
      },
    });

    // Update User & UserProgress
    const user = await User.findById(userId);
    let userProgress = await UserProgress.findOne({ user: userId });
    if (!userProgress) {
      userProgress = await UserProgress.create({ user: userId });
    }

    const isFirstTimeSolved =
      execResult.status === 'Accepted' &&
      !user.problemsSolved.some((id) => id.toString() === problemId);

    // Track attempt
    if (!user.problemsAttempted.some((id) => id.toString() === problemId)) {
      user.problemsAttempted.push(problemId);
    }

    user.totalSubmissions += 1;

    // Date formatting for activity tracking
    const today = new Date().toISOString().split('T')[0];
    const dayOfWeek = new Date().getDay(); // 0 = Sunday

    if (isFirstTimeSolved) {
      user.problemsSolved.push(problemId);

      // Points calculation
      let pointsEarned = 10;
      if (problem.difficulty === 'Medium') pointsEarned = 20;
      if (problem.difficulty === 'Hard') pointsEarned = 50;
      user.points += pointsEarned;

      // Update difficulty stats in progress
      const diffKey = problem.difficulty.toLowerCase();
      userProgress.solvedByDifficulty[diffKey] = (userProgress.solvedByDifficulty[diffKey] || 0) + 1;

      // Update pattern stats
      if (problem.pattern?.slug) {
        const curCount = userProgress.solvedByPattern.get(problem.pattern.slug) || 0;
        userProgress.solvedByPattern.set(problem.pattern.slug, curCount + 1);
      }

      // Update streaks
      const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
      const now = new Date();
      if (lastActive) {
        const diffDays = Math.floor((now - lastActive) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          user.currentStreak += 1;
        } else if (diffDays > 1) {
          user.currentStreak = 1;
        }
      } else {
        user.currentStreak = 1;
      }

      if (user.currentStreak > user.longestStreak) {
        user.longestStreak = user.currentStreak;
      }
      user.lastActiveDate = now;

      // Activity calendar
      const currentTodayCount = userProgress.contributionCalendar.get(today) || 0;
      userProgress.contributionCalendar.set(today, currentTodayCount + 1);

      // Weekly activity
      userProgress.weeklyActivity[dayOfWeek] = (userProgress.weeklyActivity[dayOfWeek] || 0) + 1;
    }

    await user.save();
    await userProgress.save();

    // Check achievement unlocks
    await checkAndAwardAchievements(user, userProgress);

    res.status(200).json({
      success: true,
      submission: {
        id: submission._id,
        status: submission.status,
        runtime: submission.runtime,
        memory: submission.memory,
        testCasesPassed: submission.testCasesPassed,
        totalTestCases: submission.totalTestCases,
        errorMessage: submission.errorMessage,
        isFirstTimeSolved,
        pointsEarned: isFirstTimeSolved
          ? problem.difficulty === 'Hard'
            ? 50
            : problem.difficulty === 'Medium'
            ? 20
            : 10
          : 0,
      },
      failedTestCase: execResult.failedTestCase,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's past submissions for a specific problem
// @route   GET /api/submissions/problem/:problemId
// @access  Private
export const getSubmissionsForProblem = async (req, res, next) => {
  try {
    const submissions = await Submission.find({
      user: req.user.id,
      problem: req.params.problemId,
    })
      .sort({ submittedAt: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      submissions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's recent submissions
// @route   GET /api/submissions/recent
// @access  Private
export const getRecentSubmissions = async (req, res, next) => {
  try {
    const submissions = await Submission.find({ user: req.user.id })
      .populate('problem', 'title slug difficulty')
      .sort({ submittedAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      submissions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get submission stats for student
// @route   GET /api/submissions/stats
// @access  Private
export const getSubmissionStats = async (req, res, next) => {
  try {
    const total = await Submission.countDocuments({ user: req.user.id });
    const accepted = await Submission.countDocuments({
      user: req.user.id,
      status: 'Accepted',
    });

    res.status(200).json({
      success: true,
      stats: {
        totalSubmissions: total,
        acceptedSubmissions: accepted,
        acceptanceRate: total > 0 ? Math.round((accepted / total) * 100) : 0,
      },
    });
  } catch (error) {
    next(error);
  }
};
