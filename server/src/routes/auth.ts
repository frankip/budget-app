import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { register, login, logout, getMe } from '../controllers/authController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', authenticate, getMe);

export default router;
