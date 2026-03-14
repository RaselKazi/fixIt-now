import type { Invoice } from "./invoice.interface.js";

export const createInvoiceFactory = (
  overrides: Partial<Invoice> = {},
): Invoice => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
