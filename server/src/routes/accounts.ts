import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getAccounts, createAccount, getAccountById } from '../controllers/accountController.js';

const router = Router();

router.use(authenticate);

router.get('/', getAccounts);
router.post('/', createAccount);
router.get('/:id', getAccountById);

export default router;
