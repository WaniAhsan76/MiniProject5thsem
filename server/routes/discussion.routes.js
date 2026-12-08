import express from 'express';
import {
  getDiscussions,
  createDiscussion,
  toggleLike,
  addComment,
  reportDiscussion,
  deleteDiscussion,
} from '../controllers/discussion.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getDiscussions);
router.post('/', protect, createDiscussion);
router.post('/:id/like', protect, toggleLike);
router.post('/:id/comment', protect, addComment);
router.post('/:id/report', protect, reportDiscussion);
router.delete('/:id', protect, deleteDiscussion);

export default router;
