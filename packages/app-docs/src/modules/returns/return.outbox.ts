export interface ReturnOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
