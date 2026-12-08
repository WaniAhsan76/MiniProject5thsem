import express from 'express';
import {
  getUserProfile,
  getUserStats,
  updateAvatar,
} from '../controllers/user.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/profile/:username', optionalAuth, getUserProfile);
router.get('/stats', protect, getUserStats);
router.put('/avatar', protect, updateAvatar);

export default router;
