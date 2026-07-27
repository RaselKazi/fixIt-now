import type { Refund } from "./refund.interface.js";

export const refundRepository = {
  findAll: async (): Promise<Refund[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Refund | null> => {
    if (!id.trim()) {
      throw new Error("Refund ID is required.");
    }

    return null;
  },

  create: async (): Promise<Refund | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Refund | null> => {
    if (!id.trim()) {
      throw new Error("Refund ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Refund ID is required.");
    }

    return false;
  },
};
