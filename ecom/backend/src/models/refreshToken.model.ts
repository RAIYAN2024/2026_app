import { Schema, model, Types } from "mongoose";

// interface IRefreshToken {
//   _id?: Types.ObjectId;
//   jti: string;
//   tokenHash: string;
//   deviceId: string;
//   userId: Types.ObjectId;
//   role: string;
//   expiresAt: Date;
//   revoked?: boolean;
//   replacedByToken?: string;
//   ip?: string;
//   userAgent?: string;
// }

const RefreshTokenSchema = new Schema<IRefreshToken>(
  {
    jti: { type: String, required: true },
    tokenHash: { type: String, required: true },
    deviceId: { type: String, required: true },
    deviceType: { type: String },
    userId: { type: Types.ObjectId, required: true },
    role: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    revoked: { type: Boolean, default: false },
    replacedByToken: { type: String },
    ip: String,
    userAgent: String,
  },
  { timestamps: true, versionKey: false }
);
// TTL index: MongoDB will delete documents after expiresAt
RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
//One active refresh token per session
RefreshTokenSchema.index({ jti: 1, userId: 1, deviceId: 1 }, { unique: true });
//fast looup during refresh
RefreshTokenSchema.index({ tokenHash: 1, revoked: 1 });
export const RefreshToken = model<IRefreshToken>(
  "RefreshToken",
  RefreshTokenSchema
);
