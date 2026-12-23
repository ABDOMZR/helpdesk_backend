import { Ticket } from '../models/Ticket.js';

export async function listTickets({ status, priority } = {}) {
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  return await Ticket.find(filter);
}

export async function findTicketById(id) {
  return await Ticket.findById(id);
}

export async function addTicket({ title, description, priority, createdBy }) {
  return await Ticket.create({ title, description, priority, createdBy });
}

export async function replaceTicket(id, { title, description, status, priority, createdBy }) {
  return await Ticket.findByIdAndUpdate(
    id,
    { title, description, status, priority, createdBy },
    { new: true, runValidators: true }
  );
}

export async function changeStatus(id, status) {
  return await Ticket.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
}

export async function removeTicket(id) {
  return await Ticket.findByIdAndDelete(id);
}