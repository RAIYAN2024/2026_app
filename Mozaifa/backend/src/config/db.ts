import mongoose from "mongoose";
import { env } from "./env";

export default async function DBConnect() {
  try {
    mongoose.connect(env.DB_URL, {
      readConcern: { level: "majority" },
      writeConcern: {
        w: "majority",
        wtimeout: 5000,
      },
      retryWrites: true,
    });
    console.log("Database connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}
