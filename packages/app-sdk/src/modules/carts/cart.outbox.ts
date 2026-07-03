export interface CartOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
