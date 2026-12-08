import express from 'express';
import {
  getNotes,
  getNoteForProblem,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/note.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getNotes);
router.get('/problem/:problemId', getNoteForProblem);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;
