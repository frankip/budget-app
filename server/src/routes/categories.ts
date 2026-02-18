import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getCategories } from '../controllers/categoryController.js';

const router = Router();

router.use(authenticate);

router.get('/', getCategories);

export default router;
