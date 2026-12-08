import express from 'express';
import {
  getProgress,
  getActivityCalendar,
  getWeeklyActivity,
  getPatternWiseProgress,
  getWeakPatternRecommendations,
  updateDailyGoal,
} from '../controllers/progress.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getProgress);
router.get('/activity', getActivityCalendar);
router.get('/weekly', getWeeklyActivity);
router.get('/patterns', getPatternWiseProgress);
router.get('/recommendations', getWeakPatternRecommendations);
router.put('/daily-goal', updateDailyGoal);

export default router;
