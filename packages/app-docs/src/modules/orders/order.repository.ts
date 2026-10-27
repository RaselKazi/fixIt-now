import type { Order } from "./order.interface.js";

export const orderRepository = {
  findAll: async (): Promise<Order[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Order | null> => {
    if (!id.trim()) {
      throw new Error("Order ID is required.");
    }

    return null;
  },

  create: async (): Promise<Order | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Order | null> => {
    if (!id.trim()) {
      throw new Error("Order ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Order ID is required.");
    }

    return false;
  },
};
