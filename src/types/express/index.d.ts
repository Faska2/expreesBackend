import type { JwtVendorPayload } from '../../utils/jwt';

declare global {
  namespace Express {
    interface Request {
      user?: JwtVendorPayload;
    }
  }
}

export {};

