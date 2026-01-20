import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { createServer } from "node:http";
import { envConfig } from "@/config/envConfig";
import { sanitizeMiddleware } from "@/middlewares/xssSanitize";
import { csrfTokenEndpoint } from "@/middlewares/csrf";

const app = express();
const server = createServer(app);
app.use(express.json());
app.use(sanitizeMiddleware);
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
    },
  })
);

app.use(
  cors({
    origin: envConfig.CLIENT_URL,
    credentials: true,
  })
);

/*routes*/
app.use("/api/getCsrf", csrfTokenEndpoint);
app.use("/api/seller", (await import("@/routes/seller.route")).default);
export default server;
