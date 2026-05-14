export interface UserIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
