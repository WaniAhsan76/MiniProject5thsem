import express from 'express';
import {
  getAdminDashboard,
  getUsers,
  updateUser,
  deleteUser,
  getSubmissions,
  getAnalytics,
  getReports,
  resolveReport,
} from '../controllers/admin.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/dashboard', getAdminDashboard);
router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/submissions', getSubmissions);
router.get('/analytics', getAnalytics);
router.get('/reports', getReports);
router.put('/reports/:id', resolveReport);

export default router;
