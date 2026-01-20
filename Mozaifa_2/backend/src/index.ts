import "dotenv/config";
import { app } from "./app";
import { Env } from "./config/env";
import { connectToDatabase } from "./config/db";
import { createServer } from "node:http";
import { initSocket } from "./sockets";
async function startServer() {
  try {
    await connectToDatabase();
    const httpServer = createServer(app);
    //Initialize Global Socket.IO
    initSocket(httpServer);
    httpServer.listen(Env.PORT);
  } catch (error) {
    process.exit(1);
  }
}
startServer();
