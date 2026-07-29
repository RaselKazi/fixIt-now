import type { Variant } from "./variant.interface.js";

export const variantRepository = {
  findAll: async (): Promise<Variant[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Variant | null> => {
    if (!id.trim()) {
      throw new Error("Product Variant ID is required.");
    }

    return null;
  },

  create: async (): Promise<Variant | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Variant | null> => {
    if (!id.trim()) {
      throw new Error("Product Variant ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Product Variant ID is required.");
    }

    return false;
  },
};
