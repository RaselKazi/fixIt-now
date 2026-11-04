import type { Request, Response, NextFunction } from "express";
import { authService } from "./auth.service.js";

export const getAuthController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await authService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Authentication retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
