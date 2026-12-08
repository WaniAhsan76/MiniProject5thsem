import express from 'express';
import {
  runCode,
  submitCode,
  getSubmissionsForProblem,
  getRecentSubmissions,
  getSubmissionStats,
} from '../controllers/submission.controller.js';
import { protect } from '../middleware/auth.js';
import { submissionLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/run', protect, submissionLimiter, runCode);
router.post('/', protect, submissionLimiter, submitCode);
router.get('/problem/:problemId', protect, getSubmissionsForProblem);
router.get('/recent', protect, getRecentSubmissions);
router.get('/stats', protect, getSubmissionStats);

export default router;
