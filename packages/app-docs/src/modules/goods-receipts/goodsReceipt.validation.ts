import { z } from "zod";

export const createGoodsReceiptSchema = z.object({});

export const updateGoodsReceiptSchema =
  createGoodsReceiptSchema.partial();

export type CreateGoodsReceiptInput =
  z.infer<typeof createGoodsReceiptSchema>;

export type UpdateGoodsReceiptInput =
  z.infer<typeof updateGoodsReceiptSchema>;
