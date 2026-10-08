import type { Request, Response, NextFunction } from "express";

export const auditLogMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
