import express from 'express';
import {
  getProblems,
  getProblemBySlug,
  getProblemsByPattern,
  toggleBookmark,
  toggleComplete,
  getRecommendedProblems,
  globalSearch,
  createProblem,
  updateProblem,
  deleteProblem,
} from '../controllers/problem.controller.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';
import { problemValidationRules, validate } from '../middleware/validate.js';

const router = express.Router();

router.get('/', optionalAuth, getProblems);
router.get('/search/global', globalSearch);
router.get('/random/recommend', protect, getRecommendedProblems);
router.get('/pattern/:patternId', optionalAuth, getProblemsByPattern);
router.get('/:slug', optionalAuth, getProblemBySlug);
router.post('/:id/bookmark', protect, toggleBookmark);
router.post('/:id/toggle-complete', protect, toggleComplete);

// Admin routes
router.post('/', protect, authorize('admin'), problemValidationRules, validate, createProblem);
router.put('/:id', protect, authorize('admin'), updateProblem);
router.delete('/:id', protect, authorize('admin'), deleteProblem);

export default router;
