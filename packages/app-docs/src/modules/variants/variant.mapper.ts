import type { Variant } from "./variant.interface.js";

export const variantMapper = {
  toResponse: (entity: Variant) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
