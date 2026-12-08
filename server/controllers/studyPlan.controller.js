import StudyPlan from '../models/StudyPlan.js';
import UserProgress from '../models/UserProgress.js';

// @desc    Get all study plans
// @route   GET /api/study-plans
// @access  Public (optional auth)
export const getStudyPlans = async (req, res, next) => {
  try {
    const plans = await StudyPlan.find({ isPublished: true })
      .populate('creator', 'fullName username')
      .sort({ duration: 1 });

    let enrolledPlanId = null;
    let completedDaysMap = {};

    if (req.user) {
      const progress = await UserProgress.findOne({ user: req.user.id });
      enrolledPlanId = progress?.currentStudyPlan?.toString() || null;
      completedDaysMap = progress?.studyPlanProgress || {};
    }

    const formatted = plans.map((plan) => {
      const p = plan.toObject();
      p.isEnrolled = enrolledPlanId === plan._id.toString();
      p.completedDays = completedDaysMap[plan._id.toString()] || [];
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
    const plan = await StudyPlan.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).populate({
      path: 'days.problems',
      select: 'problemNumber title slug difficulty acceptanceRate topicTags',
    });

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Study plan not found',
      });
    }

    const p = plan.toObject();
    let completedDays = [];

    if (req.user) {
      const progress = await UserProgress.findOne({ user: req.user.id });
      p.isEnrolled = progress?.currentStudyPlan?.toString() === plan._id.toString();
      completedDays = progress?.studyPlanProgress?.get?.(plan._id.toString()) || [];
    }

    p.completedDays = completedDays;
    p.days = p.days.map((d) => ({
      ...d,
      isCompleted: completedDays.includes(d.day),
    }));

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

    const progress = await UserProgress.findOne({ user: req.user.id });
    if (!progress) {
      return res.status(404).json({ success: false, message: 'Progress not found' });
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

    res.status(200).json({
      success: true,
      completedDays: updated,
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
