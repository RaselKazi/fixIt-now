import { priceService } from "./price.service.js";

export const priceFacade = {
  findAll: priceService.getAll,
  findById: priceService.getById,
};
