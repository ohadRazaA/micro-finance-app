import express from 'express';
import { signupController, loginController, getUser } from '../controllers/authController.js';
import { authMiddleware } from '../middlewares/auth.js';
const router = express.Router();

router.post('/signup', signupController);
router.post('/login', loginController);
router.get('/me', authMiddleware ,getUser);
export default router;