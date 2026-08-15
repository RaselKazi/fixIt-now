import type { Auth } from "./auth.interface.js";

export const createAuthFactory = (
  overrides: Partial<Auth> = {},
): Auth => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
