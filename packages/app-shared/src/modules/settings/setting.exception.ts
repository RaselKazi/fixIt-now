export class SettingException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SettingException";
  }
}
