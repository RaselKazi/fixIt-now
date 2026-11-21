import { z } from "zod";

export const createTaxSchema = z.object({});

export const updateTaxSchema =
  createTaxSchema.partial();

export type CreateTaxInput =
  z.infer<typeof createTaxSchema>;

export type UpdateTaxInput =
  z.infer<typeof updateTaxSchema>;
