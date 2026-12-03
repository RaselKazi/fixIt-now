export interface SupplierOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
