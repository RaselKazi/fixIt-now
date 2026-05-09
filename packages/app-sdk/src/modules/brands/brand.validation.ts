import { z } from "zod";

export const createBrandSchema = z.object({});

export const updateBrandSchema =
  createBrandSchema.partial();

export type CreateBrandInput =
  z.infer<typeof createBrandSchema>;

export type UpdateBrandInput =
  z.infer<typeof updateBrandSchema>;
