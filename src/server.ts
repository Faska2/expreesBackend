import 'dotenv/config';
import { createApp } from './app';
import { prisma } from './lib/prisma';
import { logger } from './utils/logger';

const port = Number(process.env.PORT ?? 3000);

async function bootstrap() {
  // Ensure database connection is valid at startup
  await prisma.$connect();

  const app = createApp();

  const server = app.listen(port, () => {
    logger.info(`Server listening on port ${port}`);
  });

  const shutdown = async () => {
    server.close(() => {
      logger.info('HTTP server closed');
    });
    await prisma.$disconnect();
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootstrap().catch((err) => {
  logger.error('Failed to start server', err);
  process.exit(1);
});
