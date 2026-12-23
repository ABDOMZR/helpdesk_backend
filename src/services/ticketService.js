import { Ticket } from '../models/Ticket.js';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Comment } from '../models/Comment.js';
import { HttpError } from '../utils/errors.js';

const populateOptions = [
  { path: 'createdBy', select: 'name email' },
  { path: 'assignedTo', select: 'name email' },
  { path: 'category', select: 'name' }
];

const isOwner = (ticket, user) => String(ticket.createdBy) === user.id;

async function loadTicket(id) {
  const ticket = await Ticket.findById(id);
  if (!ticket) throw new HttpError(404, 'Ticket introuvable');
  return ticket;
}

export async function loadReadableTicket(id, user) {
  const ticket = await loadTicket(id);
  if (user.role === 'USER' && !isOwner(ticket, user)) throw new HttpError(403, 'AccÃ¨s refusÃ©');
  return ticket;
}

async function assertCategory(id) {
  if (!id || !(await Category.exists({ _id: id }))) {
    throw new HttpError(400, 'CatÃ©gorie introuvable');
  }
}

export async function listTickets({ status, priority }, user) {
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (user.role === 'USER') filter.createdBy = user._id;
  return await Ticket.find(filter).populate(populateOptions);
}

export async function findTicket(id, user) {
  const ticket = await loadReadableTicket(id, user);
  return await ticket.populate(populateOptions);
}

export async function addTicket({ title, description, priority, category }, user) {
  await assertCategory(category);
  const ticket = await Ticket.create({ title, description, priority, category, createdBy: user._id });
  return await ticket.populate(populateOptions);
}

export async function replaceTicket(id, { title, description, priority, category }, user) {
  const ticket = await loadTicket(id);
  if (user.role !== 'ADMIN' && !isOwner(ticket, user)) throw new HttpError(403, 'AccÃ¨s refusÃ©');
  if (!title || !priority) throw new HttpError(400, 'title, priority et category sont obligatoires');
  await assertCategory(category);
  ticket.set({ title, description: description ?? '', priority, category });
  await ticket.save();
  return await ticket.populate(populateOptions);
}

export async function changeStatus(id, status) {
  if (!status) throw new HttpError(400, 'status obligatoire');
  const ticket = await loadTicket(id);
  ticket.status = status;
  await ticket.save();
  return await ticket.populate(populateOptions);
}

export async function assignTicket(id, technicianId) {
  const ticket = await loadTicket(id);
  const isStaff = technicianId &&
    (await User.exists({ _id: technicianId, role: { $in: ['TECHNICIAN', 'ADMIN'] } }));
  if (!isStaff) throw new HttpError(400, 'Technicien introuvable');
  ticket.assignedTo = technicianId;
  await ticket.save();
  return await ticket.populate(populateOptions);
}

export async function removeTicket(id) {
  const ticket = await loadTicket(id);
  await Comment.deleteMany({ ticket: ticket._id });
  await ticket.deleteOne();
  return ticket;
}
