export class StockAdjustmentException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StockAdjustmentException";
  }
}
