export const serializeLowStockAlert = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
