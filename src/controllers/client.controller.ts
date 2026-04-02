import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getPagination } from '../utils/pagination';
import { ClientService } from '../services/client.service';
import { parseId } from './helpers';
import { AppError } from '../middleware/error';

const clientService = new ClientService();

function requireUser(req: Request) {
  if (!req.user) throw new AppError(401, 'Unauthorized');
  return req.user;
}

export const createClient = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const client = await clientService.create(user, req.body as { nom: string; prenom: string; vendorId?: number });
  res.status(201).json({ success: true, client });
});

export const getClients = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const { skip, take, page, limit } = getPagination(req);
  const result = await clientService.findAll(user, { skip, take });
  res.status(200).json({ success: true, page, limit, total: result.total, clients: result.items });
});

export const getClient = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const id = parseId(req.params.id);
  const client = await clientService.findOne(user, id);
  res.status(200).json({ success: true, client });
});

export const updateClient = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const id = parseId(req.params.id);
  const client = await clientService.update(
    user,
    id,
    req.body as { nom?: string; prenom?: string; vendorId?: number }
  );
  res.status(200).json({ success: true, client });
});

export const deleteClient = asyncHandler(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const id = parseId(req.params.id);
  await clientService.remove(user, id);
  res.status(200).json({ success: true, message: 'Client deleted' });
});

