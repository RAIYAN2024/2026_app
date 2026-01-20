import "dotenv/config";
import express, { Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "node:http";
import { initSocket } from "@/config/socket";
const app: Application = express();
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const server = createServer(app);
initSocket(server);

/*routes*/
app.use("/api/v1/seller", (await import("@/routes/seller.route")).default);
export default server;
