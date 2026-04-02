import cors from 'cors';
import express from 'express';
import { errorHandler, notFound } from './middleware/error';
import { authRouter } from './routes/auth.routes';
import { categoriesRouter } from './routes/categories.routes';
import { clientsRouter } from './routes/clients.routes';
import { productsRouter } from './routes/products.routes';
import { statsRouter } from './routes/stats.routes';
import { vendorsRouter } from './routes/vendors.routes';
import { ventesRouter } from './routes/ventes.routes';

export function createApp() {
  const app = express();

  // Core middlewares
  app.use(cors());
  app.use(express.json());

  // Health check
  app.get('/health', (_req, res) => res.status(200).json({ success: true }));

  // API routes
  app.use('/api/auth', authRouter);
  app.use('/api/categories', categoriesRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/clients', clientsRouter);
  app.use('/api/vendors', vendorsRouter);
  app.use('/api/ventes', ventesRouter);
  app.use('/api/stats', statsRouter);

  // Error handling
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
