import StudyPlan from '../models/StudyPlan.js';
import UserProgress from '../models/UserProgress.js';
import User from '../models/User.js';

// @desc    Get all study plans
// @route   GET /api/study-plans
// @access  Public (optional auth)
export const getStudyPlans = async (req, res, next) => {
  try {
    const plans = await StudyPlan.find({ isPublished: true })
      .populate('creator', 'fullName username')
      .sort({ duration: 1 });

    let enrolledPlanId = null;
    let progressDoc = null;

    if (req.user) {
      progressDoc = await UserProgress.findOne({ user: req.user.id });
      enrolledPlanId = progressDoc?.currentStudyPlan?.toString() || null;
    }

    const formatted = plans.map((plan) => {
      const p = plan.toObject();
      const pid = plan._id.toString();
      const enrolledViaList = (plan.enrolledUsers || []).some(
        (uid) => uid.toString() === req.user?.id
      );
      p.isEnrolled = enrolledPlanId === pid || enrolledViaList;
      p.durationDays = p.duration;
      p.completedDays =
        progressDoc?.studyPlanProgress?.get?.(pid) ||
        progressDoc?.studyPlanProgress?.[pid] ||
        [];
      p.progressPercentage =
        p.days && p.days.length > 0
          ? Math.round((p.completedDays.length / p.days.length) * 100)
          : 0;
      return p;
    });

    res.status(200).json({
      success: true,
      count: formatted.length,
      studyPlans: formatted,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single study plan with days breakdown
// @route   GET /api/study-plans/:slug
// @access  Public (optional auth)
export const getStudyPlanBySlug = async (req, res, next) => {
  try {
    const idOrSlug = req.params.slug;
    const planQuery = idOrSlug.match(/^[0-9a-fA-F]{24}$/)
      ? { _id: idOrSlug, isPublished: true }
      : { slug: idOrSlug, isPublished: true };

    const plan = await StudyPlan.findOne(planQuery).populate({
      path: 'days.problems',
      select: 'problemNumber title slug difficulty acceptanceRate topicTags companyTags pattern',
      populate: { path: 'pattern', select: 'name slug' },
    });

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Study plan not found',
      });
    }

    const p = plan.toObject();
    p.durationDays = p.duration;
    let completedDays = [];
    let userSolvedIds = [];

    if (req.user) {
      const [progress, user] = await Promise.all([
        UserProgress.findOne({ user: req.user.id }),
        User.findById(req.user.id).select('problemsSolved'),
      ]);
      const pid = plan._id.toString();
      const enrolledViaList = (plan.enrolledUsers || []).some(
        (uid) => uid.toString() === req.user.id
      );
      p.isEnrolled = progress?.currentStudyPlan?.toString() === pid || enrolledViaList;
      completedDays =
        progress?.studyPlanProgress?.get?.(pid) ||
        progress?.studyPlanProgress?.[pid] ||
        [];
      userSolvedIds = (user?.problemsSolved || []).map((id) => id.toString());
    }

    p.completedDays = completedDays;
    p.days = (p.days || []).map((d) => ({
      ...d,
      isCompleted: completedDays.includes(d.day),
      problems: (d.problems || []).map((prob) => ({
        ...prob,
        isSolved: userSolvedIds.includes(prob._id.toString()),
      })),
    }));
    p.progressPercentage =
      p.days.length > 0 ? Math.round((completedDays.length / p.days.length) * 100) : 0;

    res.status(200).json({
      success: true,
      studyPlan: p,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Enroll in a study plan
// @route   POST /api/study-plans/enroll/:id
// @access  Private
export const enrollStudyPlan = async (req, res, next) => {
  try {
    const planId = req.params.id;
    await StudyPlan.findByIdAndUpdate(planId, {
      $addToSet: { enrolledUsers: req.user.id },
    });

    await UserProgress.findOneAndUpdate(
      { user: req.user.id },
      { currentStudyPlan: planId },
      { upsert: true }
    );

    res.status(200).json({
      success: true,
      message: 'Successfully enrolled in study plan',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle day completion in study plan
// @route   PUT /api/study-plans/progress/:id
// @access  Private
export const updatePlanProgress = async (req, res, next) => {
  try {
    const planId = req.params.id;
    const { day } = req.body;

    let progress = await UserProgress.findOne({ user: req.user.id });
    if (!progress) {
      progress = await UserProgress.create({
        user: req.user.id,
        currentStudyPlan: planId,
      });
    }

    const currentCompleted = progress.studyPlanProgress?.get(planId) || [];
    let updated;

    if (currentCompleted.includes(day)) {
      updated = currentCompleted.filter((d) => d !== day);
    } else {
      updated = [...currentCompleted, day];
    }

    progress.studyPlanProgress.set(planId, updated);
    await progress.save();

    const plan = await StudyPlan.findById(planId).select('days');
    const totalDays = plan?.days?.length || 1;
    const progressPercentage = Math.round((updated.length / totalDays) * 100);

    res.status(200).json({
      success: true,
      completedDays: updated,
      progressPercentage,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create custom study plan
// @route   POST /api/study-plans
// @access  Private
export const createStudyPlan = async (req, res, next) => {
  try {
    const plan = await StudyPlan.create({
      ...req.body,
      creator: req.user.id,
      isDefault: false,
    });
    res.status(201).json({
      success: true,
      studyPlan: plan,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update study plan (Admin)
// @route   PUT /api/study-plans/:id
// @access  Private/Admin
export const updateStudyPlan = async (req, res, next) => {
  try {
    const plan = await StudyPlan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      success: true,
      studyPlan: plan,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete study plan (Admin)
// @route   DELETE /api/study-plans/:id
// @access  Private/Admin
export const deleteStudyPlan = async (req, res, next) => {
  try {
    await StudyPlan.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Study plan deleted',
    });
  } catch (error) {
    next(error);
  }
};
