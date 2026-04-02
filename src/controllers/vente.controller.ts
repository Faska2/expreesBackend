import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getPagination } from '../utils/pagination';
import { VenteService } from '../services/vente.service';
import { parseId } from './helpers';
import { AppError } from '../middleware/error';

const venteService = new VenteService();

function requireUser(req: Request) {
  if (!req.user) throw new AppError(401, 'Unauthorized');
  return req.user;
}

export const createVente = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const vente = await venteService.create(
    user,
    req.body as { productId: number; clientId: number; qte: number }
  );
  res.status(201).json({ success: true, vente });
});

export const getVentes = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const { skip, take, page, limit } = getPagination(req);
  const result = await venteService.findAll(user, { skip, take });
  res.status(200).json({ success: true, page, limit, total: result.total, ventes: result.items });
});

export const getVente = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const id = parseId(req.params.id);
  const vente = await venteService.findOne(user, id);
  res.status(200).json({ success: true, vente });
});

export const updateVente = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const id = parseId(req.params.id);
  const vente = await venteService.update(
    user,
    id,
    req.body as { productId?: number; clientId?: number; qte?: number; date?: Date }
  );
  res.status(200).json({ success: true, vente });
});

export const deleteVente = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const id = parseId(req.params.id);
  await venteService.remove(user, id);
  res.status(200).json({ success: true, message: 'Vente deleted' });
});

