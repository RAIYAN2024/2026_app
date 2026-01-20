import { Document, Types } from "mongoose";
declare global {
  interface ISeller extends Document {
    name?: string;
    email: string;
    password: string;
    phone: string;
    phonePrefix: string;
    role: "seller" | "sub_seller";
    parent_seller?: Types.ObjectId;
    store?: Types.ObjectId;
    seller_type: "individual" | "business";
    isVerified: boolean;
    approved_status: "pending" | "approved" | "rejected";
    account_status: "active" | "inactive" | "suspended";
    block: {
      blocked: boolean;
      block_date: Date;
      block_reason: string;
    };
    createdAt: Date;
    updatedAt: Date;
    comparePassword: (candidatePassword: string) => Promise<boolean>;
  }
}

export {};
