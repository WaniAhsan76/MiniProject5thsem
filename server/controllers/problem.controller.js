import Problem from '../models/Problem.js';
import Pattern from '../models/Pattern.js';
import User from '../models/User.js';
import Bookmark from '../models/Bookmark.js';
import UserProgress from '../models/UserProgress.js';
import Achievement from '../models/Achievement.js';

// @desc    Get all problems with filtering, pagination, and solved status
// @route   GET /api/problems
// @access  Public (optional auth)
export const getProblems = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const startIndex = (page - 1) * limit;

    const { difficulty, pattern, topic, company, search, sortBy, status } = req.query;

    const query = { isPublished: true };

    if (difficulty && difficulty !== 'All') {
      query.difficulty = difficulty;
    }

    if (pattern && pattern !== 'All') {
      // pattern can be slug or ObjectId
      if (pattern.match(/^[0-9a-fA-F]{24}$/)) {
        query.pattern = pattern;
      } else {
        const foundPattern = await Pattern.findOne({ slug: pattern });
        if (foundPattern) {
          query.pattern = foundPattern._id;
        }
      }
    }

    if (topic && topic !== 'All') {
      query.topicTags = { $in: [new RegExp(topic, 'i')] };
    }

    if (company && company !== 'All') {
      query.companyTags = { $in: [new RegExp(company, 'i')] };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { topicTags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    // Filter by solved/unsolved if user is logged in
    let userSolvedProblemIds = [];
    let userAttemptedProblemIds = [];
    let userBookmarkedProblemIds = [];

    if (req.user) {
      const user = await User.findById(req.user.id);
      if (user) {
        userSolvedProblemIds = (user.problemsSolved || []).map((id) => id.toString());
        userAttemptedProblemIds = (user.problemsAttempted || []).map((id) => id.toString());
      }
      const bookmarks = await Bookmark.find({ user: req.user.id });
      userBookmarkedProblemIds = bookmarks.map((b) => b.problem.toString());

      const normalizedStatus = (status || '').toLowerCase();
      if (normalizedStatus === 'solved') {
        query._id = { $in: userSolvedProblemIds };
      } else if (normalizedStatus === 'unsolved') {
        query._id = { $nin: userSolvedProblemIds };
      } else if (normalizedStatus === 'attempted') {
        query._id = { $in: userAttemptedProblemIds, $nin: userSolvedProblemIds };
      } else if (normalizedStatus === 'bookmarked') {
        query._id = { $in: userBookmarkedProblemIds };
      }
    }

    // Sorting
    let sortOptions = { problemNumber: 1 };
    if (sortBy === 'difficulty-asc') sortOptions = { difficulty: 1 };
    if (sortBy === 'difficulty-desc') sortOptions = { difficulty: -1 };
    if (sortBy === 'acceptance') sortOptions = { acceptedSubmissions: -1 };

    const total = await Problem.countDocuments(query);
    const problems = await Problem.find(query)
      .populate('pattern', 'name slug level')
      .select('-testCases.isHidden -solutionCode')
      .sort(sortOptions)
      .skip(startIndex)
      .limit(limit);

    // Attach user-specific flags (solved, bookmarked)
    const formattedProblems = problems.map((p) => {
      const pObj = p.toObject();
      pObj.isSolved = userSolvedProblemIds.includes(p._id.toString());
      pObj.isAttempted = userAttemptedProblemIds.includes(p._id.toString());
      pObj.isBookmarked = userBookmarkedProblemIds.includes(p._id.toString());
      return pObj;
    });

    res.status(200).json({
      success: true,
      count: problems.length,
      total,
      page,
      totalPages: Math.ceil(total / limit) || 1,
      pages: Math.ceil(total / limit) || 1,
      userSolvedIds: userSolvedProblemIds,
      userBookmarkIds: userBookmarkedProblemIds,
      problems: formattedProblems,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single problem by slug
// @route   GET /api/problems/:slug
// @access  Public (optional auth)
export const getProblemBySlug = async (req, res, next) => {
  try {
    const problem = await Problem.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).populate('pattern');

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    // Filter test cases: only show non-hidden ones to the frontend
    const pObj = problem.toObject();
    pObj.visibleTestCases = (pObj.testCases || []).filter((tc) => !tc.isHidden);

    // If user is logged in, attach solved status and bookmark status
    if (req.user) {
      const user = await User.findById(req.user.id);
      pObj.isSolved = (user?.problemsSolved || []).some(
        (id) => id.toString() === problem._id.toString()
      );
      const isBookmarked = await Bookmark.exists({
        user: req.user.id,
        problem: problem._id,
      });
      pObj.isBookmarked = !!isBookmarked;

      // Update recently viewed
      await User.findByIdAndUpdate(req.user.id, {
        $pull: { recentlyViewed: { problem: problem._id } },
      });
      await User.findByIdAndUpdate(req.user.id, {
        $push: {
          recentlyViewed: {
            $each: [{ problem: problem._id, viewedAt: new Date() }],
            $slice: -10, // keep last 10
          },
        },
      });
    }

    res.status(200).json({
      success: true,
      problem: pObj,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get problems for a specific pattern
// @route   GET /api/problems/pattern/:patternId
// @access  Public (optional auth)
export const getProblemsByPattern = async (req, res, next) => {
  try {
    let patternId = req.params.patternId;
    if (!patternId.match(/^[0-9a-fA-F]{24}$/)) {
      const p = await Pattern.findOne({ slug: patternId });
      if (!p) {
        return res.status(404).json({ success: false, message: 'Pattern not found' });
      }
      patternId = p._id;
    }

    const problems = await Problem.find({ pattern: patternId, isPublished: true })
      .select('problemNumber title slug difficulty acceptanceRate topicTags companyTags')
      .sort({ problemNumber: 1 });

    let solvedIds = [];
    if (req.user) {
      const user = await User.findById(req.user.id);
      solvedIds = (user?.problemsSolved || []).map((id) => id.toString());
    }

    const data = problems.map((prob) => ({
      ...prob.toObject(),
      isSolved: solvedIds.includes(prob._id.toString()),
    }));

    res.status(200).json({
      success: true,
      count: data.length,
      problems: data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle problem bookmark
// @route   POST /api/problems/:id/bookmark
// @access  Private
export const toggleBookmark = async (req, res, next) => {
  try {
    const problemId = req.params.id;
    const userId = req.user.id;

    const existing = await Bookmark.findOne({ user: userId, problem: problemId });

    if (existing) {
      await Bookmark.findByIdAndDelete(existing._id);
      return res.status(200).json({
        success: true,
        isBookmarked: false,
        message: 'Problem removed from bookmarks',
      });
    }

    await Bookmark.create({
      user: userId,
      problem: problemId,
      list: req.body.list || 'Favorites',
    });

    res.status(200).json({
      success: true,
      isBookmarked: true,
      message: 'Problem added to bookmarks',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle problem completion (mark/unmark as completed)
// @route   POST /api/problems/:id/toggle-complete
// @access  Private
export const toggleComplete = async (req, res, next) => {
  try {
    const idOrSlug = req.params.id;
    const problem = idOrSlug.match(/^[0-9a-fA-F]{24}$/)
      ? await Problem.findById(idOrSlug).populate('pattern')
      : await Problem.findOne({ slug: idOrSlug }).populate('pattern');

    if (!problem) {
      return res.status(404).json({ success: false, message: 'Problem not found' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const alreadySolved = (user.problemsSolved || []).some(
      (pid) => pid.toString() === problem._id.toString()
    );

    const diffKey = (problem.difficulty || 'Easy').toLowerCase();
    const ptsMap = { easy: 10, medium: 20, hard: 30 };
    const pointDelta = ptsMap[diffKey] || 10;

    let userProgress = await UserProgress.findOne({ user: user._id });
    if (!userProgress) {
      userProgress = await UserProgress.create({
        user: user._id,
        solvedByDifficulty: { easy: 0, medium: 0, hard: 0 },
        weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
      });
    }

    let isSolvedNow = false;

    if (alreadySolved) {
      user.problemsSolved = (user.problemsSolved || []).filter(
        (pid) => pid.toString() !== problem._id.toString()
      );
      user.points = Math.max(0, (user.points || 0) - pointDelta);

      if (userProgress.solvedByDifficulty && userProgress.solvedByDifficulty[diffKey] > 0) {
        userProgress.solvedByDifficulty[diffKey] -= 1;
      }
      if (problem.pattern?.slug) {
        const cur = userProgress.solvedByPattern?.get(problem.pattern.slug) || 0;
        userProgress.solvedByPattern.set(problem.pattern.slug, Math.max(0, cur - 1));
      }
      isSolvedNow = false;
    } else {
      user.problemsSolved = [...(user.problemsSolved || []), problem._id];
      user.points = (user.points || 0) + pointDelta;

      // Update streak cleanly
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      const lastDate = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
      const lastStr = lastDate ? lastDate.toISOString().split('T')[0] : null;
      const yesterdayStr = new Date(today.getTime() - 86400000).toISOString().split('T')[0];

      if (lastStr === yesterdayStr) {
        user.currentStreak = (user.currentStreak || 0) + 1;
      } else if (lastStr !== todayStr || !user.currentStreak) {
        user.currentStreak = Math.max(1, user.currentStreak || 1);
      }
      if (user.currentStreak > (user.longestStreak || 0)) {
        user.longestStreak = user.currentStreak;
      }
      user.lastActiveDate = today;

      if (!userProgress.solvedByDifficulty) {
        userProgress.solvedByDifficulty = { easy: 0, medium: 0, hard: 0 };
      }
      userProgress.solvedByDifficulty[diffKey] = (userProgress.solvedByDifficulty[diffKey] || 0) + 1;

      if (problem.pattern?.slug) {
        const cur = userProgress.solvedByPattern?.get(problem.pattern.slug) || 0;
        userProgress.solvedByPattern.set(problem.pattern.slug, cur + 1);
      }

      const dayOfWeek = today.getDay();
      if (!Array.isArray(userProgress.weeklyActivity) || userProgress.weeklyActivity.length !== 7) {
        userProgress.weeklyActivity = [0, 0, 0, 0, 0, 0, 0];
      }
      userProgress.weeklyActivity[dayOfWeek] = (userProgress.weeklyActivity[dayOfWeek] || 0) + 1;
      const curCal = userProgress.contributionCalendar?.get(todayStr) || 0;
      userProgress.contributionCalendar.set(todayStr, curCal + 1);
      isSolvedNow = true;
    }

    await user.save({ validateBeforeSave: false });
    await userProgress.save();

    // Award achievements if newly solved
    if (isSolvedNow) {
      const allAchievements = await Achievement.find();
      const existingIds = (user.achievements || []).map((aid) => aid.toString());
      const newAwarded = [];
      for (const ach of allAchievements) {
        if (existingIds.includes(ach._id.toString())) continue;
        let qualifies = false;
        if (ach.category === 'problems') {
          qualifies = (user.problemsSolved?.length || 0) >= ach.requirement;
        } else if (ach.category === 'streak') {
          qualifies = (user.currentStreak || 0) >= ach.requirement || (user.longestStreak || 0) >= ach.requirement;
        }
        if (qualifies) newAwarded.push(ach._id);
      }
      if (newAwarded.length > 0) {
        await User.findByIdAndUpdate(user._id, {
          $push: { achievements: { $each: newAwarded } },
          $inc: { points: newAwarded.length * 50 },
        });
      }
    }

    res.status(200).json({
      success: true,
      isSolved: isSolvedNow,
      points: user.points,
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      message: isSolvedNow ? 'Problem marked as completed!' : 'Problem unmarked from completed',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recommended problems based on user progress
// @route   GET /api/problems/random/recommend
// @access  Private
export const getRecommendedProblems = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const solvedIds = user?.problemsSolved || [];

    // Find unsolved problems, prioritized by Easy/Medium
    const recommended = await Problem.find({
      _id: { $nin: solvedIds },
      isPublished: true,
    })
      .populate('pattern', 'name slug')
      .limit(5);

    res.status(200).json({
      success: true,
      problems: recommended,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Global search
// @route   GET /api/problems/search/global
// @access  Public
export const globalSearch = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(200).json({ success: true, results: [] });
    }

    const problems = await Problem.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { topicTags: { $in: [new RegExp(q, 'i')] } },
      ],
      isPublished: true,
    })
      .select('problemNumber title slug difficulty pattern')
      .populate('pattern', 'name slug')
      .limit(10);

    const patterns = await Pattern.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ],
      isPublished: true,
    })
      .select('name slug level icon')
      .limit(5);

    res.status(200).json({
      success: true,
      results: {
        problems,
        patterns,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new problem (admin)
// @route   POST /api/problems
// @access  Private/Admin
export const createProblem = async (req, res, next) => {
  try {
    const problem = await Problem.create(req.body);
    // Add problem to pattern
    await Pattern.findByIdAndUpdate(problem.pattern, {
      $push: { problems: problem._id },
      $inc: { totalProblems: 1 },
    });
    res.status(201).json({
      success: true,
      message: 'Problem created successfully',
      problem,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update problem (admin)
// @route   PUT /api/problems/:id
// @access  Private/Admin
export const updateProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      success: true,
      message: 'Problem updated successfully',
      problem,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete problem (admin)
// @route   DELETE /api/problems/:id
// @access  Private/Admin
export const deleteProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findByIdAndDelete(req.params.id);
    if (problem) {
      await Pattern.findByIdAndUpdate(problem.pattern, {
        $pull: { problems: problem._id },
        $inc: { totalProblems: -1 },
      });
    }
    res.status(200).json({
      success: true,
      message: 'Problem deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
