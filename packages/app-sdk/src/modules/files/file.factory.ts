import type { File } from "./file.interface.js";

export const createFileFactory = (
  overrides: Partial<File> = {},
): File => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
