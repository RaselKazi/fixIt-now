import { z } from "zod";

export const createActivityLogSchema = z.object({});

export const updateActivityLogSchema =
  createActivityLogSchema.partial();

export type CreateActivityLogInput =
  z.infer<typeof createActivityLogSchema>;

export type UpdateActivityLogInput =
  z.infer<typeof updateActivityLogSchema>;
