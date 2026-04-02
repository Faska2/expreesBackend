import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1).optional(),
  price: z.number().positive(),
  categoryId: z.number().int().positive()
});

export const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().min(1).optional().nullable(),
  price: z.number().positive().optional(),
  categoryId: z.number().int().positive().optional()
});

