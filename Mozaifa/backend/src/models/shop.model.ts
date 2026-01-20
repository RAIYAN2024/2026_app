import { env } from "@/config/env";
import { Schema, model } from "mongoose";
import slugify from "slugify";

const ShopSchema = new Schema<IShop>(
  {
    store_name: {
      en: { type: String, required: true },
      bn: { type: String },
    },
    store_logo: { type: String, default: "" },
    store_banner: { type: String, default: "" },
    seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
    approved_status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    store_url: { type: String },
    slug: { type: String },
  },
  {
    timestamps: true,
  }
);

ShopSchema.pre<IShop>("save", async function () {
  if (this.isModified("store_name.en")) {
    const baseSlug = slugify(this.store_name.en, {
      lower: true,
      strict: true,
    });

    this.slug = `${baseSlug}-${this.seller.toString().slice(-6)}`;
  }

  if (!this.store_url) {
    this.store_url = `${env.CLIENT_URL}/shop/${this.slug}`;
  }
});

ShopSchema.index({ slug: 1 }, { unique: true });
ShopSchema.index({ store_url: 1 }, { unique: true });
ShopSchema.index({ seller: 1 });
export const Shop = model<IShop>("Shop", ShopSchema);
