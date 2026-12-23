import {
  listTickets,
  findTicketById,
  addTicket,
  replaceTicket,
  changeStatus,
  removeTicket
} from '../services/ticketService.js';
import { handleError } from '../utils/handleError.js';

export async function getAllTickets(req, res) {
  try {
    return res.json(await listTickets(req.query));
  } catch (error) {
    return handleError(res, error);
  }
}

export async function getTicketById(req, res) {
  try {
    const ticket = await findTicketById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json(ticket);
  } catch (error) {
    return handleError(res, error);
  }
}

export async function createTicket(req, res) {
  const { title, description, priority, createdBy } = req.body ?? {};
  if (!title || !createdBy) {
    return res.status(400).json({ message: 'title et createdBy sont obligatoires' });
  }
  try {
    const ticket = await addTicket({ title, description, priority, createdBy });
    return res.status(201).json(ticket);
  } catch (error) {
    return handleError(res, error);
  }
}

export async function updateTicket(req, res) {
  const { title, description, status, priority, createdBy } = req.body ?? {};
  if (!title || !status || !priority || !createdBy) {
    return res.status(400).json({ message: 'Données incomplètes' });
  }
  try {
    const ticket = await replaceTicket(req.params.id, { title, description, status, priority, createdBy });
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json(ticket);
  } catch (error) {
    return handleError(res, error);
  }
}

export async function updateTicketStatus(req, res) {
  const { status } = req.body ?? {};
  if (!status) {
    return res.status(400).json({ message: 'status obligatoire' });
  }
  try {
    const ticket = await changeStatus(req.params.id, status);
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json(ticket);
  } catch (error) {
    return handleError(res, error);
  }
}

export async function deleteTicket(req, res) {
  try {
    const deleted = await removeTicket(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json({ message: 'Ticket supprimé', ticket: deleted });
  } catch (error) {
    return handleError(res, error);
  }
}