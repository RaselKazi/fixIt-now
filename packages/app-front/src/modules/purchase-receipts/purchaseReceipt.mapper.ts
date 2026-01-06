import type { PurchaseReceipt } from "./purchaseReceipt.interface.js";

export const purchaseReceiptMapper = {
  toResponse: (entity: PurchaseReceipt) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
