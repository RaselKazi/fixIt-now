import type { Event } from "./event.interface.js";

export const eventMapper = {
  toResponse: (entity: Event) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
