import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct
} from '../controllers/product.controller';
import { auth, allowRoles } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createProductSchema, updateProductSchema } from '../validators/product.validator';

export const productsRouter = Router();

productsRouter.use(auth, allowRoles('ADMIN', 'VENDOR'));

productsRouter.post('/', validate(createProductSchema), createProduct);
productsRouter.get('/', getProducts);
productsRouter.get('/:id', getProduct);
productsRouter.put('/:id', validate(updateProductSchema), updateProduct);
productsRouter.delete('/:id', deleteProduct);

