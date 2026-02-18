import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getDashboardStats } from '../controllers/reportsController.js';

const router = Router();

router.use(authenticate);

router.get('/dashboard', getDashboardStats);

export default router;
