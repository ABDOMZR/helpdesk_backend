import { listComments, addComment } from '../services/commentService.js';

export async function getTicketComments(req, res) {
  res.json(await listComments(req.params.id, req.user));
}

export async function createComment(req, res) {
  res.status(201).json(await addComment(req.params.id, req.body?.message, req.user));
}
