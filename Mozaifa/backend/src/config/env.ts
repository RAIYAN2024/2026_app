export const env = {
  PORT: process.env.PORT || 3500,
  DB_URL: process.env.DB_URL || "mongodb://localhost:27017",
  CSRF_SECRET: process.env.CSRF_SECRET || "csrf-secret",
  NODE_ENV: process.env.NODE_ENV || "development",
  CLIENT_URL: process.env.CLIENT_URL || "",
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || "access-token-secret",
};
