import { orderService } from "./order.service.js";

export const orderFacade = {
  findAll: orderService.getAll,
  findById: orderService.getById,
};
