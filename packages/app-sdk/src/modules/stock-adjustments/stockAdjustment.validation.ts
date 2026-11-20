import { z } from "zod";

export const createStockAdjustmentSchema = z.object({});

export const updateStockAdjustmentSchema =
  createStockAdjustmentSchema.partial();

export type CreateStockAdjustmentInput =
  z.infer<typeof createStockAdjustmentSchema>;

export type UpdateStockAdjustmentInput =
  z.infer<typeof updateStockAdjustmentSchema>;
