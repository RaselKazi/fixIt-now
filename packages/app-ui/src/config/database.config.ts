export const DATABASE_CONFIG = {
  url: process.env.DATABASE_URL ?? "",
  connectionLimit: 10,
  timeout: 5000,
} as const;
