import { Document, Types } from "mongoose";

declare global {
  interface IShop extends Document {
    _id: Types.ObjectId;
    ownerId: string;
    sellerId: Types.ObjectId;
    storeName: { en: string; bn?: string };
    storeLogo: string;
    storeBanner: string;
    slug: string;
    storeUrl: string;
    verified: boolean;
    verifiedAt: Date;
    holidayMode: {
      enabled: boolean;
      startDate: Date;
      endDate: Date;
    };
    isMall: boolean;
    createdAt: Date;
    updatedAt: Date;
  }
}
