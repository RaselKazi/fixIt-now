import { shipmentService } from "./shipment.service.js";

export const shipmentFacade = {
  findAll: shipmentService.getAll,
  findById: shipmentService.getById,
};
