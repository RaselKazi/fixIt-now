import { bookingRepository } from "./booking.repository.js";

export const bookingService = {
  getAll: async () => {
    return bookingRepository.findAll();
  },

  getById: async (id: string) => {
    return bookingRepository.findById(id);
  },

  create: async () => {
    return bookingRepository.create();
  },

  update: async (id: string) => {
    return bookingRepository.update(id);
  },

  delete: async (id: string) => {
    return bookingRepository.delete(id);
  },
};
