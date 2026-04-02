import { Router } from 'express';
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategory,
  updateCategory
} from '../controllers/category.controller';
import { auth, allowRoles } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createCategorySchema, updateCategorySchema } from '../validators/category.validator';

export const categoriesRouter = Router();

categoriesRouter.use(auth, allowRoles('ADMIN', 'VENDOR'));

categoriesRouter.post('/', validate(createCategorySchema), createCategory);
categoriesRouter.get('/', getCategories);
categoriesRouter.get('/:id', getCategory);
categoriesRouter.put('/:id', validate(updateCategorySchema), updateCategory);
categoriesRouter.delete('/:id', deleteCategory);

