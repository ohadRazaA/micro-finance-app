import express from 'express';
import { addLoanCategoryController, getAnApplicationController, getAllApplications } from '../controllers/adminController.js';
import { adminAuthMiddleware } from '../middlewares/auth.js';
const router = express.Router();

router.get('/get-all-applications', adminAuthMiddleware , getAllApplications);
router.post('/add-loan-category', adminAuthMiddleware , addLoanCategoryController);
router.get('/get-an-application/:id', adminAuthMiddleware , getAnApplicationController);

export default router;