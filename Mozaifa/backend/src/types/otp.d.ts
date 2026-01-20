import { Document, Types } from "mongoose";
declare global {
  interface IOtp extends Document {
    targetId?: Types.ObjectId;
    email?: string;
    role:
      | "seller"
      | "user"
      | "sub_seller"
      | "admin_staff"
      | "supper_admin"
      | "md";
    otp: string;
    type: "signup" | "2fa" | "forgot-password";
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
  }
}
