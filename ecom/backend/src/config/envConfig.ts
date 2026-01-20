export const envConfig = {
  PORT: process.env.PORT || 3500,
  CSRF_SECRET: process.env.CSRF_SECRET || "",
  SERVER_URL: process.env.SERVER_URL || "",
  CLIENT_URL: process.env.CLIENT_URL || "",
  NODE_ENV: process.env.NODE_ENV || "development",
  JWT_SECRET: process.env.JWT_SECRET || "",
};
