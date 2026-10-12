import type { Cart } from "./cart.interface.js";

export const cartRepository = {
  findAll: async (): Promise<Cart[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Cart | null> => {
    if (!id.trim()) {
      throw new Error("Shopping Cart ID is required.");
    }

    return null;
  },

  create: async (): Promise<Cart | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Cart | null> => {
    if (!id.trim()) {
      throw new Error("Shopping Cart ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Shopping Cart ID is required.");
    }

    return false;
  },
};
