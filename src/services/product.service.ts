import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error';

export class ProductService {
  async create(data: { name: string; description?: string; price: number; categoryId: number }) {
    const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
    if (!category) throw new AppError(404, 'Category not found');

    return prisma.product.create({
      data,
      include: { category: true }
    });
  }

  async findAll(pagination?: { skip?: number; take?: number }) {
    const [items, total] = await Promise.all([
      prisma.product.findMany({
        skip: pagination?.skip,
        take: pagination?.take,
        orderBy: { id: 'desc' },
        include: { category: true }
      }),
      prisma.product.count()
    ]);

    return { items, total };
  }

  async findOne(id: number) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true }
    });
    if (!product) throw new AppError(404, 'Product not found');
    return product;
  }

  async update(
    id: number,
    data: { name?: string; description?: string | null; price?: number; categoryId?: number }
  ) {
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'Product not found');

    if (data.categoryId !== undefined) {
      const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
      if (!category) throw new AppError(404, 'Category not found');
    }

    return prisma.product.update({
      where: { id },
      data: {
        ...data,
        description: data.description === null ? null : data.description
      },
      include: { category: true }
    });
  }

  async remove(id: number) {
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'Product not found');

    return prisma.product.delete({ where: { id } });
  }
}

