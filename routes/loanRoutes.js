import express from 'express';
import { createLoanApplicationController, getLoanCategoryController, getLoanApplicationController } from '../controllers/loanController.js';
import { authMiddleware } from '../middlewares/auth.js';
const router = express.Router();

router.post('/add-loan', authMiddleware , createLoanApplicationController);
router.get('/get-loan', authMiddleware , getLoanApplicationController);
router.get('/get-loan-category', authMiddleware , getLoanCategoryController);
export default router;