import { Router } from 'express';
import * as tickets from '../controllers/ticketController.js';
import { getTicketComments, createComment } from '../controllers/commentController.js';
import { authenticate, authorize } from '../middlewares/auth.js';
import { listTickets } from '../services/ticketService.js';

const router = Router();

router.get('/', async (req, res) => {
  res.json(await listTickets(req.query, { role: 'ADMIN' }));
});

router.use(authenticate);
router.get('/:id', tickets.getTicketById);
router.post('/', tickets.createTicket);
router.put('/:id', tickets.updateTicket);
router.patch('/:id/status', authorize('TECHNICIAN', 'ADMIN'), tickets.updateTicketStatus);
router.patch('/:id/assign', authorize('ADMIN'), tickets.assignTechnician);
router.delete('/:id', authorize('ADMIN'), tickets.deleteTicket);
router.get('/:id/comments', getTicketComments);
router.post('/:id/comments', createComment);

export default router;