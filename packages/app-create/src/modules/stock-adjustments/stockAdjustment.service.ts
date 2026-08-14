import { stockAdjustmentRepository } from "./stockAdjustment.repository.js";

export const stockAdjustmentService = {
  getAll: async () => {
    return stockAdjustmentRepository.findAll();
  },

  getById: async (id: string) => {
    return stockAdjustmentRepository.findById(id);
  },

  create: async () => {
    return stockAdjustmentRepository.create();
  },

  update: async (id: string) => {
    return stockAdjustmentRepository.update(id);
  },

  delete: async (id: string) => {
    return stockAdjustmentRepository.delete(id);
  },
};
