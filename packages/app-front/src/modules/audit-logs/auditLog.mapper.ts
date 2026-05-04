import type { AuditLog } from "./auditLog.interface.js";

export const auditLogMapper = {
  toResponse: (entity: AuditLog) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
