import express from 'express';
import {
  getAchievements,
  getUserAchievements,
} from '../controllers/achievement.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getAchievements);
router.get('/user', protect, getUserAchievements);

export default router;
