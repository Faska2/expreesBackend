import type { Request } from 'express';

export function getPagination(req: Request, defaults: { page?: number; limit?: number } = {}) {
  const pageRaw = req.query.page;
  const limitRaw = req.query.limit;

  const page = Math.max(1, Number(pageRaw ?? defaults.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(limitRaw ?? defaults.limit ?? 20)));

  const skip = (page - 1) * limit;
  const take = limit;

  return { page, limit, skip, take };
}

