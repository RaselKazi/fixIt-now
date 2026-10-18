export interface FileOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
