import { Schema, model, Types } from "mongoose";

export interface IRefreshToken {
  jti: string;
  tokenHash: string;
  deviceId: string;
  deviceType: "web" | "mobile_app";
  userId: Types.ObjectId;
  role: "user" | "seller" | "admin";
  expiresAt: Date;
  revokedAt?: Date | null;
  replacedByToken?: string;
  ip?: string;
  userAgent?: string;
}

const RefreshTokenSchema = new Schema<IRefreshToken>(
  {
    jti: {
      type: String,
      required: true,
      index: true,
    },
    tokenHash: {
      type: String,
      required: true,
      index: true,
    },
    deviceId: {
      type: String,
      required: true,
      index: true,
    },
    // deviceType: {
    //   type: String,
    //   enum: ["web", "mobile_app"],
    //   required: true,
    // },
    userId: {
      type: Types.ObjectId,
      required: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["user", "seller", "admin"],
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    revokedAt: {
      type: Date,
      default: null,
      index: true,
    },
    replacedByToken: String,
    ip: String,
    userAgent: String,
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// 🔥 TTL cleanup (auto delete expired tokens)
RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// 🔥 Fast lookup during refresh
RefreshTokenSchema.index({ tokenHash: 1, revokedAt: 1 });

// 🔥 Per-user per-device queries
RefreshTokenSchema.index({ userId: 1, deviceId: 1, revokedAt: 1 });

export const RefreshToken = model<IRefreshToken>(
  "RefreshToken",
  RefreshTokenSchema
);
