import { Category } from '../models/Category.js';

export async function listCategories() {
  return await Category.find();
}

export async function addCategory({ name, description }) {
  return await Category.create({ name, description });
}
