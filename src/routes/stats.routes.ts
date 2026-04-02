import { Router } from 'express';
import { auth, allowRoles } from '../middleware/auth';
import { getStats } from '../controllers/stats.controller';

export const statsRouter = Router();

statsRouter.use(auth, allowRoles('ADMIN', 'VENDOR'));

statsRouter.get('/', getStats);

