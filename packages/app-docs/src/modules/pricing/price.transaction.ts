export const priceTransaction = {
  execute: async <T>(callback: () => Promise<T>): Promise<T> => {
    return callback();
  },
};
