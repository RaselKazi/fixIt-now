export interface AccountIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
