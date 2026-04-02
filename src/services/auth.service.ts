import bcrypt from 'bcrypt';
import type { Vendor } from '../generated/prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error';
import { signVendorToken } from '../utils/jwt';

export type SafeVendor = Omit<Vendor, 'password'>;

function toSafeVendor(vendor: Vendor): SafeVendor {
  const { password: _password, ...safe } = vendor;
  return safe;
}

export class AuthService {
  async register(input: { name: string; email: string; password: string }) {
    const existing = await prisma.vendor.findUnique({ where: { email: input.email } });
    if (existing) throw new AppError(409, 'Email already in use');

    const hashed = await bcrypt.hash(input.password, 10);

    const vendor = await prisma.vendor.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        password: hashed,
        role: 'VENDOR'
      }
    });

    const token = signVendorToken({ vendorId: vendor.id, role: vendor.role });
    return { vendor: toSafeVendor(vendor), token };
  }

  async login(input: { email: string; password: string }) {
    const vendor = await prisma.vendor.findUnique({ where: { email: input.email.toLowerCase() } });
    if (!vendor) throw new AppError(401, 'Invalid credentials');

    const ok = await bcrypt.compare(input.password, vendor.password);
    if (!ok) throw new AppError(401, 'Invalid credentials');

    const token = signVendorToken({ vendorId: vendor.id, role: vendor.role });
    return { vendor: toSafeVendor(vendor), token };
  }
}

