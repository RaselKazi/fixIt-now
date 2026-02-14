export interface InvoiceIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
