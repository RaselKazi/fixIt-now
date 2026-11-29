export interface ShipmentOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
