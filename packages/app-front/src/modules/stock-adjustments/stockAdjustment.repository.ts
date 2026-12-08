import type { StockAdjustment } from "./stockAdjustment.interface.js";

export const stockAdjustmentRepository = {
  findAll: async (): Promise<StockAdjustment[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<StockAdjustment | null> => {
    if (!id.trim()) {
      throw new Error("Stock Adjustment ID is required.");
    }

    return null;
  },

  create: async (): Promise<StockAdjustment | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<StockAdjustment | null> => {
    if (!id.trim()) {
      throw new Error("Stock Adjustment ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Stock Adjustment ID is required.");
    }

    return false;
  },
};
