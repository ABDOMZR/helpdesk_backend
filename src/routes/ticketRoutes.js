import { Router } from 'express';
import * as tickets from '../controllers/ticketController.js';
import { getTicketComments, createComment } from '../controllers/commentController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = Router();

router.use(authenticate);
router.get('/', tickets.getAllTickets);
router.get('/:id', tickets.getTicketById);
router.post('/', tickets.createTicket);
router.put('/:id', tickets.updateTicket);
router.patch('/:id/status', authorize('TECHNICIAN', 'ADMIN'), tickets.updateTicketStatus);
router.patch('/:id/assign', authorize('ADMIN'), tickets.assignTechnician);
router.delete('/:id', authorize('ADMIN'), tickets.deleteTicket);
router.get('/:id/comments', getTicketComments);
router.post('/:id/comments', createComment);

export default router;
