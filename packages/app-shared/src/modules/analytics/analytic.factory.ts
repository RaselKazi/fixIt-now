import type { Analytic } from "./analytic.interface.js";

export const createAnalyticFactory = (
  overrides: Partial<Analytic> = {},
): Analytic => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
