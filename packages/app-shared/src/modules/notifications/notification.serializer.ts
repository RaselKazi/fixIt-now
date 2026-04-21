export const serializeNotification = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
