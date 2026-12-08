import express from 'express';
import {
  getBookmarks,
  addBookmark,
  removeBookmark,
  getBookmarkLists,
} from '../controllers/bookmark.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getBookmarks);
router.post('/', addBookmark);
router.get('/lists', getBookmarkLists);
router.delete('/:id', removeBookmark);

export default router;
