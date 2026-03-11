import { supplierPaymentRepository } from "./supplierPayment.repository.js";

export const supplierPaymentService = {
  getAll: async () => {
    return supplierPaymentRepository.findAll();
  },

  getById: async (id: string) => {
    return supplierPaymentRepository.findById(id);
  },

  create: async () => {
    return supplierPaymentRepository.create();
  },

  update: async (id: string) => {
    return supplierPaymentRepository.update(id);
  },

  delete: async (id: string) => {
    return supplierPaymentRepository.delete(id);
  },
};
