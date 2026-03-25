import type { Coupon } from "./coupon.interface.js";

export const createCouponFactory = (
  overrides: Partial<Coupon> = {},
): Coupon => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
