import mongoose from "mongoose";
import { Env } from "./env";

export async function connectToDatabase() {
  try {
    await mongoose.connect(Env.DB_URL);
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
}
