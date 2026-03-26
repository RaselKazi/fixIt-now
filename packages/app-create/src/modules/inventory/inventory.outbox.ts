export interface InventoryOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
