import express from 'express';
import {
  getStudyPlans,
  getStudyPlanBySlug,
  enrollStudyPlan,
  updatePlanProgress,
  createStudyPlan,
  updateStudyPlan,
  deleteStudyPlan,
} from '../controllers/studyPlan.controller.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getStudyPlans);
router.get('/:slug', optionalAuth, getStudyPlanBySlug);
router.post('/enroll/:id', protect, enrollStudyPlan);
router.put('/progress/:id', protect, updatePlanProgress);
router.post('/', protect, createStudyPlan);

// Admin routes
router.put('/:id', protect, authorize('admin'), updateStudyPlan);
router.delete('/:id', protect, authorize('admin'), deleteStudyPlan);

export default router;
