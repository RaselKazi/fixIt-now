import type { Report } from "./report.interface.js";

export const createReportFactory = (
  overrides: Partial<Report> = {},
): Report => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
