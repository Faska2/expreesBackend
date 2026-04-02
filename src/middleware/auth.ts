import type { NextFunction, Request, Response } from 'express';
import { verifyVendorToken } from '../utils/jwt';
import { AppError } from './error';

export function auth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) return next(new AppError(401, 'Missing Authorization header'));

  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return next(new AppError(401, 'Invalid Authorization header'));

  try {
    const payload = verifyVendorToken(token);
    req.user = payload;
    return next();
  } catch {
    return next(new AppError(401, 'Unauthorized'));
  }
}

export function allowRoles(...roles: Array<'ADMIN' | 'VENDOR'>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(new AppError(401, 'Unauthorized'));
    if (!roles.includes(req.user.role)) return next(new AppError(403, 'Forbidden'));
    return next();
  };
}

