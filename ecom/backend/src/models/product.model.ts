import { Schema, model } from "mongoose";
import slugify from "slugify";
const productSchema = new Schema<IProduct>(
  {
    title: {
      en: { type: String, required: true },
      bn: { type: String },
    },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    images: [{ type: String, default: [] }],
    seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
    store: { type: Schema.Types.ObjectId, ref: "Store", required: true },
    seller_sku: { type: String, required: true },
    slug: { type: String },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    isActive: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);
productSchema.pre<IProduct>("save", async function (this: IProduct) {
  if (!this.slug) {
    let baseSlug = slugify(this.title.en, { lower: true, strict: true });
    let slug = baseSlug;
    let count = 1;

    while (await Product.exists({ slug })) {
      slug = `${baseSlug}-${count++}`;
    }

    this.slug = slug;
  }
});
productSchema.index({ slug: 1 });
productSchema.index({ slug: 1 }, { unique: true });
export const Product = model<IProduct>("Product", productSchema);
