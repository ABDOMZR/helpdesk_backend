import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { HttpError } from '../utils/errors.js';

export async function register({ name, email, password }) {
  if (!name || typeof email !== 'string' || typeof password !== 'string' || password.length < 8) {
    throw new HttpError(400, 'name, email et password (8 caractÃ¨res minimum) sont obligatoires');
  }
  const hash = await bcrypt.hash(password, 10);
  return await User.create({ name, email, password: hash });
}

export async function login({ email, password }) {
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'email et password sont obligatoires');
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user?.password || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, 'Identifiants invalides');
  }
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  return { token, user };
}
