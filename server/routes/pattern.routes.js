import express from 'express';
import {
  getPatterns,
  getPatternBySlug,
  getPatternProgress,
  createPattern,
  updatePattern,
  deletePattern,
} from '../controllers/pattern.controller.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getPatterns);
router.get('/:slug', optionalAuth, getPatternBySlug);
router.get('/:slug/progress', protect, getPatternProgress);

// Admin routes
router.post('/', protect, authorize('admin'), createPattern);
router.put('/:id', protect, authorize('admin'), updatePattern);
router.delete('/:id', protect, authorize('admin'), deletePattern);

export default router;
