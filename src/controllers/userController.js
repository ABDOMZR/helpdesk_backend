import { listUsers, changeRole } from '../services/userService.js';

export async function getAllUsers(req, res) {
  res.json(await listUsers());
}

export async function updateUserRole(req, res) {
  res.json(await changeRole(req.params.id, req.body?.role));
}
