import { Router } from 'express';
import { auth, allowRoles } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createVenteSchema, updateVenteSchema } from '../validators/vente.validator';
import { createVente, deleteVente, getVente, getVentes, updateVente } from '../controllers/vente.controller';

export const ventesRouter = Router();

ventesRouter.use(auth, allowRoles('ADMIN', 'VENDOR'));

ventesRouter.post('/', validate(createVenteSchema), createVente);
ventesRouter.get('/', getVentes);
ventesRouter.get('/:id', getVente);
ventesRouter.put('/:id', validate(updateVenteSchema), updateVente);
ventesRouter.delete('/:id', deleteVente);

