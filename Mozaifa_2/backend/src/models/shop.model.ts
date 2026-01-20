import { Env } from "@/config/env";
import { Schema, model } from "mongoose";
import slugify from "slugify";
const ShopSchema = new Schema<IShop>(
  {
    ownerId: { type: String },
    sellerId: { type: Schema.Types.ObjectId, ref: "Seller" },
    storeName: { en: String, bn: String },
    storeLogo: { type: String, default: "" },
    storeBanner: { type: String, default: "" },
    slug: { type: String, default: "" },
    storeUrl: { type: String, default: "" },
    verified: { type: Boolean, default: false },
    verifiedAt: { type: Date },
    holidayMode: {
      enabled: { type: Boolean, default: false },
      startDate: { type: Date },
      endDate: { type: Date },
    },
    isMall: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);
ShopSchema.pre<IShop>("save", async function () {
  // create slug only once
  if (this.isNew && !this.slug) {
    const baseSlug = slugify(this.storeName.en, {
      lower: true,
      strict: true,
      trim: true,
    });

    this.slug = `${baseSlug}-${this.sellerId.toString().slice(-6)}`;
  }

  // always ensure storeUrl exists
  if (!this.storeUrl && this.slug) {
    this.storeUrl = `${Env.CLIENT_URL}/shop/${this.slug}`;
  }
});

ShopSchema.index({ slug: 1 }, { unique: true });
ShopSchema.index({ storeUrl: 1 }, { unique: true });
ShopSchema.index({ sellerId: 1 });
export const Shop = model<IShop>("Shop", ShopSchema);
