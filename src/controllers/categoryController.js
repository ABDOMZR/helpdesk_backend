import { listCategories, addCategory } from '../services/categoryService.js';

export async function getAllCategories(req, res) {
  res.json(await listCategories());
}

export async function createCategory(req, res) {
  res.status(201).json(await addCategory(req.body ?? {}));
}
