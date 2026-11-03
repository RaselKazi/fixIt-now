export const LOGGER_CONFIG = {
  level: process.env.LOG_LEVEL ?? "info",
  format: "json",
  timestamp: true,
} as const;
