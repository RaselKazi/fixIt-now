import { z } from "zod";

export const createNotificationSchema = z.object({});

export const updateNotificationSchema =
  createNotificationSchema.partial();

export type CreateNotificationInput =
  z.infer<typeof createNotificationSchema>;

export type UpdateNotificationInput =
  z.infer<typeof updateNotificationSchema>;
