import bcrypt from 'bcrypt';
import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error';

export class VendorService {
  private vendorSelect = {
    id: true,
    name: true,
    email: true,
    role: true
  } as const;

  async create(data: { name: string; email: string; password: string; role: 'ADMIN' | 'VENDOR' }) {
    const existing = await prisma.vendor.findUnique({ where: { email: data.email.toLowerCase() } });
    if (existing) throw new AppError(409, 'Email already in use');

    const hashed = await bcrypt.hash(data.password, 10);

    return prisma.vendor.create({
      data: { name: data.name, email: data.email.toLowerCase(), password: hashed, role: data.role },
      select: this.vendorSelect
    });
  }

  async findAll(pagination?: { skip?: number; take?: number }) {
    const [items, total] = await Promise.all([
      prisma.vendor.findMany({
        skip: pagination?.skip,
        take: pagination?.take,
        orderBy: { id: 'desc' },
        select: this.vendorSelect
      }),
      prisma.vendor.count()
    ]);

    return { items, total };
  }

  async findOne(id: number) {
    const vendor = await prisma.vendor.findUnique({ where: { id }, select: this.vendorSelect });
    if (!vendor) throw new AppError(404, 'Vendor not found');
    return vendor;
  }

  async update(
    id: number,
    data: { name?: string; email?: string; password?: string; role?: 'ADMIN' | 'VENDOR' }
  ) {
    const existing = await prisma.vendor.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'Vendor not found');

    const updateData: any = { ...data };
    if (data.email) updateData.email = data.email.toLowerCase();
    if (data.password) updateData.password = await bcrypt.hash(data.password, 10);

    return prisma.vendor.update({ where: { id }, data: updateData, select: this.vendorSelect });
  }

  async remove(id: number) {
    const existing = await prisma.vendor.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'Vendor not found');
    return prisma.vendor.delete({ where: { id }, select: this.vendorSelect });
  }
}

