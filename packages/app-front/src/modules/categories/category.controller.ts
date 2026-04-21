import type { Request, Response, NextFunction } from "express";
import { categoryService } from "./category.service.js";

export const getCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await categoryService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Category retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
