export interface StockAdapter {
  execute(): Promise<void>;
}
