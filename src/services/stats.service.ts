import { prisma } from '../lib/prisma';
import type { AuthUser } from './client.service';

export class StatsService {
  async getStats(auth: AuthUser) {
    const where = auth.role === 'VENDOR' ? { client: { vendorId: auth.vendorId } } : undefined;

    const ventes = await prisma.vente.findMany({
      where,
      select: {
        qte: true,
        product: { select: { price: true } }
      }
    });

    const totalSales = ventes.reduce((acc, v) => acc + v.qte, 0);
    const totalRevenue = ventes.reduce((acc, v) => acc + v.qte * v.product.price, 0);

    return {
      totalSales,
      totalRevenue
    };
  }
}

