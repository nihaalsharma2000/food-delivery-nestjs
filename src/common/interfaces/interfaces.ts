import { Request } from 'express';

export interface JwtPayload {
  id: number;
  role: string;
}

export interface RequestWithUser extends Request {
  user?: JwtPayload;
}
