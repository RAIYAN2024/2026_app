import { Schema, model } from "mongoose";
const OtpSchema = new Schema<IOtp>({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  targetId: { type: Schema.Types.ObjectId, refPath: "role" },
  role: {
    type: String,
    enum: ["seller", "user", "sub_seller", "admin_staff", "supper_admin", "md"],
    required: true,
  },
  type: {
    type: String,
    enum: ["signup", "2fa", "forgot-password"],
    required: true,
  },
  expiresAt: { type: Date, required: true },
});
OtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
OtpSchema.index({ email: 1, type: 1 }, { unique: true, sparse: true });
export const Otp = model<IOtp>("Otp", OtpSchema);
