import type { Discount } from "./discount.interface.js";

export const discountMapper = {
  toResponse: (entity: Discount) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
