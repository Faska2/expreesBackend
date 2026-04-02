import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getPagination } from '../utils/pagination';
import { ProductService } from '../services/product.service';
import { parseId } from './helpers';

const productService = new ProductService();

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await productService.create(
    req.body as { name: string; description?: string; price: number; categoryId: number }
  );
  res.status(201).json({ success: true, product });
});

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const { skip, take, page, limit } = getPagination(req);
  const result = await productService.findAll({ skip, take });
  res.status(200).json({ success: true, page, limit, total: result.total, products: result.items });
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const product = await productService.findOne(id);
  res.status(200).json({ success: true, product });
});

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const product = await productService.update(
    id,
    req.body as { name?: string; description?: string | null; price?: number; categoryId?: number }
  );
  res.status(200).json({ success: true, product });
});

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  await productService.remove(id);
  res.status(200).json({ success: true, message: 'Product deleted' });
});

