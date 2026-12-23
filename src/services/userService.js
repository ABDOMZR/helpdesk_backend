import { User, ROLES } from '../models/User.js';
import { HttpError } from '../utils/errors.js';

export async function listUsers() {
  return await User.find();
}

export async function changeRole(id, role) {
  if (!ROLES.includes(role)) throw new HttpError(400, 'RÃ´le invalide');
  const user = await User.findById(id);
  if (!user) throw new HttpError(404, 'Utilisateur introuvable');
  user.role = role;
  return await user.save();
}
