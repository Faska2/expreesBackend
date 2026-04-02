import { Router } from 'express';
import {
  createVendor,
  deleteVendor,
  getVendor,
  getVendors,
  updateVendor
} from '../controllers/vendor.controller';
import { auth, allowRoles } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createVendorSchema, updateVendorSchema } from '../validators/vendor.validator';

export const vendorsRouter = Router();

vendorsRouter.use(auth, allowRoles('ADMIN'));

vendorsRouter.post('/', validate(createVendorSchema), createVendor);
vendorsRouter.get('/', getVendors);
vendorsRouter.get('/:id', getVendor);
vendorsRouter.put('/:id', validate(updateVendorSchema), updateVendor);
vendorsRouter.delete('/:id', deleteVendor);

