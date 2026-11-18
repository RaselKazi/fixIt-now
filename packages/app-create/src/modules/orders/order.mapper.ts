import type { Order } from "./order.interface.js";

export const orderMapper = {
  toResponse: (entity: Order) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
