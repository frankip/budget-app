import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getTransactions, createTransaction } from '../controllers/transactionController.js';

const router = Router();

router.use(authenticate);

router.get('/', getTransactions);
router.post('/', createTransaction);

export default router;
