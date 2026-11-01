import type { StockCount } from "./stockCount.interface.js";

export const stockCountMapper = {
  toResponse: (entity: StockCount) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
