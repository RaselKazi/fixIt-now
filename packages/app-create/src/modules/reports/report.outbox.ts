export interface ReportOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
