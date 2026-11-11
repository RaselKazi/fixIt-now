import { categoryRepository } from "./category.repository.js";

export const categoryService = {
  getAll: async () => {
    return categoryRepository.findAll();
  },

  getById: async (id: string) => {
    return categoryRepository.findById(id);
  },

  create: async () => {
    return categoryRepository.create();
  },

  update: async (id: string) => {
    return categoryRepository.update(id);
  },

  delete: async (id: string) => {
    return categoryRepository.delete(id);
  },
};
