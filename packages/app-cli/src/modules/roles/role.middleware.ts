import type { Request, Response, NextFunction } from "express";

export const roleMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
