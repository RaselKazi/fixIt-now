export interface TransactionOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
