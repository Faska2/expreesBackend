import { Router } from 'express';
import {
  createClient,
  deleteClient,
  getClient,
  getClients,
  updateClient
} from '../controllers/client.controller';
import { auth, allowRoles } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createClientSchema, updateClientSchema } from '../validators/client.validator';

export const clientsRouter = Router();

clientsRouter.use(auth, allowRoles('ADMIN', 'VENDOR'));

clientsRouter.post('/', validate(createClientSchema), createClient);
clientsRouter.get('/', getClients);
clientsRouter.get('/:id', getClient);
clientsRouter.put('/:id', validate(updateClientSchema), updateClient);
clientsRouter.delete('/:id', deleteClient);

