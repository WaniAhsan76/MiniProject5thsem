import express from 'express';
import { getLeaderboard } from '../controllers/leaderboard.controller.js';

const router = express.Router();

router.get('/:timeframe', getLeaderboard);
router.get('/', (req, res, next) => {
  req.params.timeframe = 'all-time';
  getLeaderboard(req, res, next);
});

export default router;
