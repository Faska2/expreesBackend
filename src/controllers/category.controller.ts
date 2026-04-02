import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getPagination } from '../utils/pagination';
import { CategoryService } from '../services/category.service';
import { parseId } from './helpers';

const categoryService = new CategoryService();

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await categoryService.create(req.body as { name: string; color: string });
  res.status(201).json({ success: true, category });
});

export const getCategories = asyncHandler(async (req: Request, res: Response) => {
  const { skip, take, page, limit } = getPagination(req);
  const result = await categoryService.findAll({ skip, take });
  res.status(200).json({ success: true, page, limit, total: result.total, categories: result.items });
});

export const getCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const category = await categoryService.findOne(id);
  res.status(200).json({ success: true, category });
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const category = await categoryService.update(id, req.body as { name?: string; color?: string });
  res.status(200).json({ success: true, category });
});

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  await categoryService.remove(id);
  res.status(200).json({ success: true, message: 'Category deleted' });
});

