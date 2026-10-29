export interface SupplierPaymentAdapter {
  execute(): Promise<void>;
}
