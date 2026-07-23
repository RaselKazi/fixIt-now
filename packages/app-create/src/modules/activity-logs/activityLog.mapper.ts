import type { ActivityLog } from "./activityLog.interface.js";

export const activityLogMapper = {
  toResponse: (entity: ActivityLog) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
