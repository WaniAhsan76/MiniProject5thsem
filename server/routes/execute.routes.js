import express from 'express';
import { runCodeDirect, getAiTutor } from '../controllers/execute.controller.js';
import { protect } from '../middleware/auth.js';
import { submissionLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/run', protect, submissionLimiter, runCodeDirect);
router.post('/ai-tutor', protect, getAiTutor);

export default router;
