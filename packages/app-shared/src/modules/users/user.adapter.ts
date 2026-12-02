export interface UserAdapter {
  execute(): Promise<void>;
}
