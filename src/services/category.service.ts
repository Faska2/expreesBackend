import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error';

export class CategoryService {
  async create(data: { name: string; color: string }) {
    return prisma.category.create({ data });
  }

  async findAll(pagination?: { skip?: number; take?: number }) {
    const [items, total] = await Promise.all([
      prisma.category.findMany({
        skip: pagination?.skip,
        take: pagination?.take,
        orderBy: { id: 'desc' },
        include: { products: true }
      }),
      prisma.category.count()
    ]);

    return { items, total };
  }

  async findOne(id: number) {
    const category = await prisma.category.findUnique({
      where: { id },
      include: { products: true }
    });
    if (!category) throw new AppError(404, 'Category not found');
    return category;
  }

  async update(id: number, data: { name?: string; color?: string }) {
    const exists = await prisma.category.findUnique({ where: { id } });
    if (!exists) throw new AppError(404, 'Category not found');

    return prisma.category.update({ where: { id }, data });
  }

  async remove(id: number) {
    const exists = await prisma.category.findUnique({ where: { id } });
    if (!exists) throw new AppError(404, 'Category not found');

    return prisma.category.delete({ where: { id } });
  }
}

