import { transactionService } from "./transaction.service.js";

export const transactionFacade = {
  findAll: transactionService.getAll,
  findById: transactionService.getById,
};
