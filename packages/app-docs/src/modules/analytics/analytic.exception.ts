export class AnalyticException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AnalyticException";
  }
}
