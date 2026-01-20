import cookieParser from "cookie-parser";
import express from "express";
import type { Application } from "express";
import cors from "cors";
const app: Application = express();
//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    // methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
//Routes
app.use("/api/v1/seller", (await import("@/routes/seller.route")).default);
export { app };
