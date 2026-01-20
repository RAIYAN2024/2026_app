import { Types, Document } from "mongoose";

declare global {
  interface IShop extends Document {
    store_name: {
      en: string;
      bn?: string;
    };
    store_logo?: string;
    store_banner?: string;
    seller: Types.ObjectId;
    approved_status: "pending" | "approved" | "rejected";
    store_url?: string;
    slug?: string;
  }
}

export {};
