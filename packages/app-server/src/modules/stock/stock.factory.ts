import type { Stock } from "./stock.interface.js";

export const createStockFactory = (
  overrides: Partial<Stock> = {},
): Stock => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
