import { Schema, model } from "mongoose";
const ImageSchema = new Schema<IProductImage>(
  {
    url: { type: String, required: true },
    alt: { type: String },
  },
  { _id: false },
);

const OptionSchema = new Schema<IProductOption>(
  {
    name: { type: String, required: true },
    values: { type: [String], required: true },
  },
  { _id: false },
);

const VariantSchema = new Schema<IProductVariant>({
  sku: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  images: [ImageSchema],
  options: { type: Map, of: String, required: true },
  isActive: { type: Boolean, default: true },
});

const ProductSchema = new Schema<IProduct>(
  {
    sellerId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Seller",
      index: true,
    },
    storeId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Shop",
      index: true,
    },
    title: {
      en: { type: String, required: true },
      bn: { type: String, required: true },
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Category",
    },
    price: { type: Number, required: true },
    totalStock: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
    status: { type: String, enum: ["online", "rejected"], default: "online" },
    images: [ImageSchema],
    options: [OptionSchema],
    variants: [VariantSchema],
    tags: { type: [String] },
  },
  { timestamps: true },
);

ProductSchema.index({ "title.en": "text", tags: "text" });
ProductSchema.index({ categoryId: 1 });
ProductSchema.index({ sellerId: 1, status: 1 });
export const Product = model<IProduct>("Product", ProductSchema);
