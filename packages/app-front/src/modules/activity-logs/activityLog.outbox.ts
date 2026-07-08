export interface ActivityLogOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
