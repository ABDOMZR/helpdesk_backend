import * as service from '../services/ticketService.js';

export async function getAllTickets(req, res) {
  res.json(await service.listTickets(req.query, req.user));
}

export async function getTicketById(req, res) {
  res.json(await service.findTicket(req.params.id, req.user));
}

export async function createTicket(req, res) {
  res.status(201).json(await service.addTicket(req.body ?? {}, req.user));
}

export async function updateTicket(req, res) {
  res.json(await service.replaceTicket(req.params.id, req.body ?? {}, req.user));
}

export async function updateTicketStatus(req, res) {
  res.json(await service.changeStatus(req.params.id, req.body?.status));
}

export async function assignTechnician(req, res) {
  res.json(await service.assignTicket(req.params.id, req.body?.assignedTo));
}

export async function deleteTicket(req, res) {
  const ticket = await service.removeTicket(req.params.id);
  res.json({ message: 'Ticket supprimÃ©', ticket });
}
