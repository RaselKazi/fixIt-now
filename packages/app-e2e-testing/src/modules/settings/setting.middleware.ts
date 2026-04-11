import type { Request, Response, NextFunction } from "express";

export const settingMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
