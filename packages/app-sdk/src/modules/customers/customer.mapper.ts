import type { Customer } from "./customer.interface.js";

export const customerMapper = {
  toResponse: (entity: Customer) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
