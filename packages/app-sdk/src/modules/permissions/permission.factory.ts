import type { Permission } from "./permission.interface.js";

export const createPermissionFactory = (
  overrides: Partial<Permission> = {},
): Permission => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
