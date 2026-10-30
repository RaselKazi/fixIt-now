export const priceLogger = {
  info(message: string): void {
    console.info("[Product Pricing]", message);
  },

  error(message: string): void {
    console.error("[Product Pricing]", message);
  },
};
