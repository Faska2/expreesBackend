import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error';
import type { AuthUser } from './client.service';

export class VenteService {
  async create(auth: AuthUser, data: { productId: number; clientId: number; qte: number }) {
    const [product, client] = await Promise.all([
      prisma.product.findUnique({ where: { id: data.productId } }),
      prisma.client.findUnique({ where: { id: data.clientId } })
    ]);

    if (!product) throw new AppError(404, 'Product not found');
    if (!client) throw new AppError(404, 'Client not found');

    if (auth.role === 'VENDOR' && client.vendorId !== auth.vendorId) {
      throw new AppError(403, 'Forbidden');
    }

    return prisma.vente.create({
      data,
      include: { product: true, client: true }
    });
  }

  async findAll(auth: AuthUser, pagination?: { skip?: number; take?: number }) {
    const where = auth.role === 'VENDOR' ? { client: { vendorId: auth.vendorId } } : undefined;

    const [items, total] = await Promise.all([
      prisma.vente.findMany({
        where,
        skip: pagination?.skip,
        take: pagination?.take,
        orderBy: { id: 'desc' },
        include: { product: true, client: true }
      }),
      prisma.vente.count({ where })
    ]);

    return { items, total };
  }

  async findOne(auth: AuthUser, id: number) {
    const vente = await prisma.vente.findFirst({
      where: { id, ...(auth.role === 'VENDOR' ? { client: { vendorId: auth.vendorId } } : {}) },
      include: { product: true, client: true }
    });
    if (!vente) throw new AppError(404, 'Vente not found');
    return vente;
  }

  async update(
    auth: AuthUser,
    id: number,
    data: { productId?: number; clientId?: number; qte?: number; date?: Date }
  ) {
    const existing = await prisma.vente.findFirst({
      where: { id, ...(auth.role === 'VENDOR' ? { client: { vendorId: auth.vendorId } } : {}) }
    });
    if (!existing) throw new AppError(404, 'Vente not found');

    if (data.productId !== undefined) {
      const product = await prisma.product.findUnique({ where: { id: data.productId } });
      if (!product) throw new AppError(404, 'Product not found');
    }

    if (data.clientId !== undefined) {
      const client = await prisma.client.findUnique({ where: { id: data.clientId } });
      if (!client) throw new AppError(404, 'Client not found');
      if (auth.role === 'VENDOR' && client.vendorId !== auth.vendorId) throw new AppError(403, 'Forbidden');
    }

    return prisma.vente.update({
      where: { id },
      data,
      include: { product: true, client: true }
    });
  }

  async remove(auth: AuthUser, id: number) {
    const existing = await prisma.vente.findFirst({
      where: { id, ...(auth.role === 'VENDOR' ? { client: { vendorId: auth.vendorId } } : {}) }
    });
    if (!existing) throw new AppError(404, 'Vente not found');
    return prisma.vente.delete({ where: { id } });
  }
}

