export const serializePurchaseOrder = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
