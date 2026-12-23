import { Router } from 'express';
import { getAllUsers, updateUserRole } from '../controllers/userController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = Router();

router.use(authenticate, authorize('ADMIN'));
router.get('/', getAllUsers);
router.patch('/:id/role', updateUserRole);

export default router;
