import type { Payment } from "./payment.interface.js";

export const paymentRepository = {
  findAll: async (): Promise<Payment[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Payment | null> => {
    if (!id.trim()) {
      throw new Error("Payment ID is required.");
    }

    return null;
  },

  create: async (): Promise<Payment | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Payment | null> => {
    if (!id.trim()) {
      throw new Error("Payment ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Payment ID is required.");
    }

    return false;
  },
};
