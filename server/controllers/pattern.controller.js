import Pattern from '../models/Pattern.js';
import Problem from '../models/Problem.js';
import User from '../models/User.js';

// @desc    Get all patterns grouped by level with user completion
// @route   GET /api/patterns
// @access  Public (optional auth)
export const getPatterns = async (req, res, next) => {
  try {
    const patterns = await Pattern.find({ isPublished: true }).sort({
      level: 1,
      order: 1,
    });

    let solvedProblemIds = [];
    if (req.user) {
      const user = await User.findById(req.user.id);
      solvedProblemIds = (user?.problemsSolved || []).map((id) => id.toString());
    }

    // Group by level
    const levelNames = {
      1: 'DSA Fundamentals',
      2: 'Important Problem-Solving Patterns',
      3: 'Advanced Patterns',
      4: 'Advanced Data Structures & Algorithms',
    };

    const grouped = [1, 2, 3, 4].map((lvl) => {
      const levelPatterns = patterns
        .filter((p) => p.level === lvl)
        .map((p) => {
          const pObj = p.toObject();
          const problemIds = (pObj.problems || []).map((id) => id.toString());
          const solvedInPattern = problemIds.filter((id) =>
            solvedProblemIds.includes(id)
          ).length;

          pObj.totalProblems = problemIds.length || pObj.totalProblems || 0;
          pObj.solvedProblems = solvedInPattern;
          pObj.completionPercentage =
            pObj.totalProblems > 0
              ? Math.round((solvedInPattern / pObj.totalProblems) * 100)
              : 0;

          return pObj;
        });

      return {
        level: lvl,
        levelName: levelNames[lvl],
        patterns: levelPatterns,
      };
    });

    const flatPatterns = grouped.flatMap((g) =>
      g.patterns.map((pat) => ({
        ...pat,
        problemCount: pat.totalProblems,
      }))
    );

    res.status(200).json({
      success: true,
      levels: grouped,
      patterns: flatPatterns,
      totalPatterns: patterns.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single pattern by slug with full learning content
// @route   GET /api/patterns/:slug
// @access  Public (optional auth)
export const getPatternBySlug = async (req, res, next) => {
  try {
    const pattern = await Pattern.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).populate({
      path: 'problems',
      select: 'problemNumber title slug difficulty acceptanceRate topicTags companyTags',
    });

    if (!pattern) {
      return res.status(404).json({
        success: false,
        message: 'DSA Pattern not found',
      });
    }

    const patternObj = pattern.toObject();

    // Check user's solved problems in this pattern
    let userSolvedIds = [];
    if (req.user) {
      const user = await User.findById(req.user.id);
      userSolvedIds = (user?.problemsSolved || []).map((id) => id.toString());
    }

    if (patternObj.problems) {
      patternObj.problems = patternObj.problems.map((prob) => ({
        ...prob,
        isSolved: userSolvedIds.includes(prob._id.toString()),
      }));
    }

    const solvedCount = (patternObj.problems || []).filter((p) => p.isSolved).length;
    patternObj.solvedProblems = solvedCount;
    patternObj.totalProblems = patternObj.problems?.length || 0;
    patternObj.completionPercentage =
      patternObj.totalProblems > 0
        ? Math.round((solvedCount / patternObj.totalProblems) * 100)
        : 0;

    res.status(200).json({
      success: true,
      pattern: patternObj,
      problems: patternObj.problems || [],
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get pattern progress for logged in student
// @route   GET /api/patterns/:slug/progress
// @access  Private
export const getPatternProgress = async (req, res, next) => {
  try {
    const pattern = await Pattern.findOne({ slug: req.params.slug });
    if (!pattern) {
      return res.status(404).json({ success: false, message: 'Pattern not found' });
    }

    const user = await User.findById(req.user.id);
    const solvedIds = (user?.problemsSolved || []).map((id) => id.toString());
    const patternProblemIds = (pattern.problems || []).map((id) => id.toString());

    const solvedInPattern = patternProblemIds.filter((id) => solvedIds.includes(id)).length;
    const total = patternProblemIds.length;

    res.status(200).json({
      success: true,
      pattern: pattern.name,
      solved: solvedInPattern,
      total,
      percentage: total > 0 ? Math.round((solvedInPattern / total) * 100) : 0,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create pattern (admin)
// @route   POST /api/patterns
// @access  Private/Admin
export const createPattern = async (req, res, next) => {
  try {
    const pattern = await Pattern.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Pattern created successfully',
      pattern,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update pattern (admin)
// @route   PUT /api/patterns/:id
// @access  Private/Admin
export const updatePattern = async (req, res, next) => {
  try {
    const pattern = await Pattern.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      success: true,
      message: 'Pattern updated successfully',
      pattern,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete pattern (admin)
// @route   DELETE /api/patterns/:id
// @access  Private/Admin
export const deletePattern = async (req, res, next) => {
  try {
    await Pattern.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Pattern deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
