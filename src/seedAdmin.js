import mongoose from 'mongoose';
import { connectDB } from './config/database.js';
import { register } from './services/authService.js';
import { changeRole } from './services/userService.js';

await connectDB();
const admin = await register({
  name: 'Admin',
  email: process.env.ADMIN_EMAIL,
  password: process.env.ADMIN_PASSWORD
});
await changeRole(admin.id, 'ADMIN');
console.log('Administrateur crÃ©Ã©');
await mongoose.disconnect();
