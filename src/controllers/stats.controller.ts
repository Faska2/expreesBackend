import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { StatsService } from '../services/stats.service';
import { AppError } from '../middleware/error';

const statsService = new StatsService();

export const getStats = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Unauthorized');
  const stats = await statsService.getStats(req.user);
  res.status(200).json({ success: true, stats });
});

