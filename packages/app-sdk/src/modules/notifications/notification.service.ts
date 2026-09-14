import { notificationRepository } from "./notification.repository.js";

export const notificationService = {
  getAll: async () => {
    return notificationRepository.findAll();
  },

  getById: async (id: string) => {
    return notificationRepository.findById(id);
  },

  create: async () => {
    return notificationRepository.create();
  },

  update: async (id: string) => {
    return notificationRepository.update(id);
  },

  delete: async (id: string) => {
    return notificationRepository.delete(id);
  },
};
