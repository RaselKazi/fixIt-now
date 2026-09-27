export const serializeCoupon = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
