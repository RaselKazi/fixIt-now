import type { Request, Response, NextFunction } from "express";
import { wishlistService } from "./wishlist.service.js";

export const getWishlistController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await wishlistService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Wishlist retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
