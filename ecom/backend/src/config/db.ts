import mongoose from "mongoose";
import { envConfig } from "./envConfig";

export async function ConnectDB() {
  try {
    await mongoose.connect(envConfig.SERVER_URL, {
      readConcern: { level: "majority" },
      writeConcern: {
        w: "majority",
        wtimeout: 5000,
      },
      retryWrites: true,
    });
  } catch (error: any) {
    process.exit(1);
  }
}
