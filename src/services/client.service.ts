import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error';

export type AuthUser = { vendorId: number; role: 'ADMIN' | 'VENDOR' };

export class ClientService {
  async create(auth: AuthUser, data: { nom: string; prenom: string; vendorId?: number }) {
    const vendorId = auth.role === 'VENDOR' ? auth.vendorId : data.vendorId;
    if (!vendorId) throw new AppError(400, 'vendorId is required');

    const vendor = await prisma.vendor.findUnique({ where: { id: vendorId } });
    if (!vendor) throw new AppError(404, 'Vendor not found');

    return prisma.client.create({
      data: { nom: data.nom, prenom: data.prenom, vendorId },
      include: { vendor: true }
    });
  }

  async findAll(auth: AuthUser, pagination?: { skip?: number; take?: number }) {
    const where = auth.role === 'VENDOR' ? { vendorId: auth.vendorId } : undefined;

    const [items, total] = await Promise.all([
      prisma.client.findMany({
        where,
        skip: pagination?.skip,
        take: pagination?.take,
        orderBy: { id: 'desc' },
        include: { vendor: true }
      }),
      prisma.client.count({ where })
    ]);

    return { items, total };
  }

  async findOne(auth: AuthUser, id: number) {
    const client = await prisma.client.findFirst({
      where: { id, ...(auth.role === 'VENDOR' ? { vendorId: auth.vendorId } : {}) },
      include: { vendor: true }
    });
    if (!client) throw new AppError(404, 'Client not found');
    return client;
  }

  async update(
    auth: AuthUser,
    id: number,
    data: { nom?: string; prenom?: string; vendorId?: number }
  ) {
    const existing = await prisma.client.findFirst({
      where: { id, ...(auth.role === 'VENDOR' ? { vendorId: auth.vendorId } : {}) }
    });
    if (!existing) throw new AppError(404, 'Client not found');

    if (auth.role === 'VENDOR' && data.vendorId !== undefined && data.vendorId !== auth.vendorId) {
      throw new AppError(403, 'Vendors cannot reassign clients');
    }

    if (auth.role === 'ADMIN' && data.vendorId !== undefined) {
      const vendor = await prisma.vendor.findUnique({ where: { id: data.vendorId } });
      if (!vendor) throw new AppError(404, 'Vendor not found');
    }

    return prisma.client.update({
      where: { id },
      data,
      include: { vendor: true }
    });
  }

  async remove(auth: AuthUser, id: number) {
    const existing = await prisma.client.findFirst({
      where: { id, ...(auth.role === 'VENDOR' ? { vendorId: auth.vendorId } : {}) }
    });
    if (!existing) throw new AppError(404, 'Client not found');

    return prisma.client.delete({ where: { id } });
  }
}

