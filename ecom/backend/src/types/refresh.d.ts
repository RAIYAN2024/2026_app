import { Types } from "mongoose";

declare global {
  interface IRefreshToken {
    _id?: Types.ObjectId;
    jti: string;
    tokenHash: string;
    deviceId: string;
    deviceType: "web" | "mobile";
    userId: Types.ObjectId;
    role: string;
    expiresAt: Date;
    revoked?: boolean;
    replacedByToken?: string;
    ip?: string;
    userAgent?: string;
    createdAt?: Date;
    updatedAt?: Date;
  }
}

export {};
