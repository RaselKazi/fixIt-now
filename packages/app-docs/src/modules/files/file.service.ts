import { fileRepository } from "./file.repository.js";

export const fileService = {
  getAll: async () => {
    return fileRepository.findAll();
  },

  getById: async (id: string) => {
    return fileRepository.findById(id);
  },

  create: async () => {
    return fileRepository.create();
  },

  update: async (id: string) => {
    return fileRepository.update(id);
  },

  delete: async (id: string) => {
    return fileRepository.delete(id);
  },
};
