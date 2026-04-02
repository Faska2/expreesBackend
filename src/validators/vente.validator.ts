import { z } from 'zod';

export const createVenteSchema = z.object({
  productId: z.number().int().positive(),
  clientId: z.number().int().positive(),
  qte: z.number().int().positive()
});

export const updateVenteSchema = z.object({
  productId: z.number().int().positive().optional(),
  clientId: z.number().int().positive().optional(),
  qte: z.number().int().positive().optional(),
  date: z.coerce.date().optional()
});

