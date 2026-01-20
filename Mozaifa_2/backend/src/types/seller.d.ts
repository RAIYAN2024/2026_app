import { Document, Types } from "mongoose";

declare global {
  interface ISeller extends Document {
    _id: Types.ObjectId;
    shopId?: Types.ObjectId;
    parentId?: Types.ObjectId;
    ownerId?: string;
    email: string;
    phone: string;
    name?: string;
    password: string;
    isOwner: boolean;
    isActive: boolean;
    accountStatus:
      | "active"
      | "inactive"
      | "blocked"
      | "suspended"
      | "onboarding"
      | "pending";
    accountType: "Individual" | "Business";
    verified: boolean;
    verifiedAt?: Date;
    suspendedAt?: Date;
    suspendedUntil?: Date;
    blockedAt?: Date;
    unblockedAt?: Date;
    statusReason?: string;
    roles: number;
    type: "Seller" | "Sub_Account";
    createdAt?: Date;
    updatedAt?: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
  }
}
