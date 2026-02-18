import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getCategories, createCategory } from '../controllers/categoryController.js';

const router = Router();

router.use(authenticate);

router.get('/', getCategories);
router.post('/', createCategory);

export default router;
