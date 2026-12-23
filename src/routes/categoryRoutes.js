import { Router } from 'express';
import { getAllCategories, createCategory } from '../controllers/categoryController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = Router();

router.use(authenticate);
router.get('/', getAllCategories);
router.post('/', authorize('ADMIN'), createCategory);

export default router;
