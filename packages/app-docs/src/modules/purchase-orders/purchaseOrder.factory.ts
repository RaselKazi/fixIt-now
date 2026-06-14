import type { PurchaseOrder } from "./purchaseOrder.interface.js";

export const createPurchaseOrderFactory = (
  overrides: Partial<PurchaseOrder> = {},
): PurchaseOrder => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
