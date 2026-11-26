import type { Request, Response, NextFunction } from "express";
import { permissionService } from "./permission.service.js";

export const getPermissionController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await permissionService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Permission retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
