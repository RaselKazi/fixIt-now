import { priceRepository } from "./price.repository.js";

export const priceService = {
  getAll: async () => {
    return priceRepository.findAll();
  },

  getById: async (id: string) => {
    return priceRepository.findById(id);
  },

  create: async () => {
    return priceRepository.create();
  },

  update: async (id: string) => {
    return priceRepository.update(id);
  },

  delete: async (id: string) => {
    return priceRepository.delete(id);
  },
};
