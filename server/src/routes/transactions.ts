import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getTransactions, createTransaction, getDashboardStats } from '../controllers/transactionController.js';

const router = Router();

router.use(authenticate);

router.get('/', getTransactions);
router.post('/', createTransaction);
router.get('/stats/dashboard', getDashboardStats);

export default router;
