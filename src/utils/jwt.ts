import jwt, { type SignOptions } from 'jsonwebtoken';

export interface JwtVendorPayload {
  vendorId: number;
  role: 'ADMIN' | 'VENDOR';
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is missing. Add it to your .env file.');
  }
  return secret;
}

export function signVendorToken(payload: JwtVendorPayload) {
  // jsonwebtoken types require a constrained string (e.g. "7d") or a number.
  const expiresIn: SignOptions['expiresIn'] = (process.env.JWT_EXPIRES_IN as SignOptions['expiresIn']) || '7d';
  return jwt.sign(payload, getJwtSecret(), { expiresIn });
}

export function verifyVendorToken(token: string): JwtVendorPayload {
  const decoded = jwt.verify(token, getJwtSecret());
  if (typeof decoded !== 'object' || decoded === null) {
    throw new Error('Invalid token');
  }
  const vendorId = Number((decoded as any).vendorId);
  const role = (decoded as any).role;

  if (!Number.isInteger(vendorId) || vendorId <= 0) throw new Error('Invalid token');
  if (role !== 'ADMIN' && role !== 'VENDOR') throw new Error('Invalid token');

  return { vendorId, role };
}
