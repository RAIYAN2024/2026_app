import { envConfig } from "@/config/envConfig";
import { Schema, model } from "mongoose";
import slugify from "slugify";
const StoreSchema = new Schema<IStore>(
  {
    store_name: {
      en: { type: String, required: true },
      bn: { type: String },
    },
    store_logo: { type: String, default: "" },
    store_cover: { type: String, default: "" },
    seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    store_url: { type: String, unique: true },
    slug: { type: String, unique: true },
  },
  { versionKey: false, timestamps: true }
);

StoreSchema.pre("save", async function (this: IStore) {
  if (this.isNew || this.isModified("store_name.en")) {
    let baseSlug = slugify(this.store_name.en, {
      lower: true,
      strict: true,
      trim: true,
    });
    let slug = baseSlug;
    let count = 1;

    while (await Store.exists({ slug })) {
      slug = `${baseSlug}-${count++}`;
    }

    this.slug = slug;
    this.store_url = `${envConfig.CLIENT_URL}/shop/${this.slug}`;
  }
});

export const Store = model<IStore>("Store", StoreSchema);
