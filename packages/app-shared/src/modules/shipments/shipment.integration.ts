export interface ShipmentIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
