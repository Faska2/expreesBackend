import { z } from 'zod';

export const createClientSchema = z.object({
  nom: z.string().min(1),
  prenom: z.string().min(1),
  vendorId: z.number().int().positive().optional()
});

export const updateClientSchema = z.object({
  nom: z.string().min(1).optional(),
  prenom: z.string().min(1).optional(),
  vendorId: z.number().int().positive().optional()
});

