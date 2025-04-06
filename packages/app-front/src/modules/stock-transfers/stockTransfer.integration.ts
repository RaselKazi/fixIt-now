export interface StockTransferIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
