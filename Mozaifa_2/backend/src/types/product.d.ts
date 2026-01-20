import { Document, Types } from "mongoose";
declare global {
  interface IProductImage {
    url: string;
    alt?: string;
  }
  interface IProductOption {
    name: string;
    values: string[];
  }

  interface IProductVariant {
    sku: string;
    price: number;
    stock: number;
    images?: IProductImage[];
    options: Record<string, string>;
    isActive: boolean;
  }
  interface IProduct extends Document {
    sellerId: Types.ObjectId;
    storeId: Types.ObjectId;
    title: { en: string; bn: string };
    categoryId: Types.ObjectId;
    price: number;
    totalStock: number;
    isActive: boolean;
    status: "online" | "rejected";
    images: IProductImage[];
    options?: IProductOption[];
    variants?: IProductVariant[];
    tags?: string[];
    createdAt: Date;
    updatedAt: Date;
  }
}
