import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getPagination } from '../utils/pagination';
import { VendorService } from '../services/vendor.service';
import { parseId } from './helpers';

const vendorService = new VendorService();

export const createVendor = asyncHandler(async (req: Request, res: Response) => {
  const vendor = await vendorService.create(
    req.body as { name: string; email: string; password: string; role: 'ADMIN' | 'VENDOR' }
  );
  res.status(201).json({ success: true, vendor });
});

export const getVendors = asyncHandler(async (req: Request, res: Response) => {
  const { skip, take, page, limit } = getPagination(req);
  const result = await vendorService.findAll({ skip, take });
  res.status(200).json({ success: true, page, limit, total: result.total, vendors: result.items });
});

export const getVendor = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const vendor = await vendorService.findOne(id);
  res.status(200).json({ success: true, vendor });
});

export const updateVendor = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const vendor = await vendorService.update(
    id,
    req.body as { name?: string; email?: string; password?: string; role?: 'ADMIN' | 'VENDOR' }
  );
  res.status(200).json({ success: true, vendor });
});

export const deleteVendor = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  await vendorService.remove(id);
  res.status(200).json({ success: true, message: 'Vendor deleted' });
});

