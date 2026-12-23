import { Comment } from '../models/Comment.js';
import { HttpError } from '../utils/errors.js';
import { loadReadableTicket } from './ticketService.js';

export async function listComments(ticketId, user) {
  const ticket = await loadReadableTicket(ticketId, user);
  return await Comment.find({ ticket: ticket._id })
    .populate('author', 'name email')
    .sort({ createdAt: 1 });
}

export async function addComment(ticketId, message, user) {
  const ticket = await loadReadableTicket(ticketId, user);
  if (!message) throw new HttpError(400, 'message obligatoire');
  const comment = await Comment.create({ message, author: user._id, ticket: ticket._id });
  return await comment.populate('author', 'name email');
}
