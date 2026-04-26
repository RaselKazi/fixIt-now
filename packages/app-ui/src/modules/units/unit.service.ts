import { unitRepository } from "./unit.repository.js";

export const unitService = {
  getAll: async () => {
    return unitRepository.findAll();
  },

  getById: async (id: string) => {
    return unitRepository.findById(id);
  },

  create: async () => {
    return unitRepository.create();
  },

  update: async (id: string) => {
    return unitRepository.update(id);
  },

  delete: async (id: string) => {
    return unitRepository.delete(id);
  },
};
