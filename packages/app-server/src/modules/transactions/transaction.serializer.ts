export const serializeTransaction = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
