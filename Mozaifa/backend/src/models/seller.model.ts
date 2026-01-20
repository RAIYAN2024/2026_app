import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

const SellerSchema = new Schema<ISeller>(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    phonePrefix: { type: String, default: "+88" },
    role: { type: String, enum: ["seller", "sub_seller"], default: "seller" },
    parent_seller: { type: Schema.Types.ObjectId, ref: "Seller" },
    store: { type: Schema.Types.ObjectId, ref: "Store" },
    seller_type: {
      type: String,
      enum: ["individual", "business"],
      default: "individual",
    },
    block: {
      blocked: { type: Boolean, default: false },
      block_date: { type: Date },
      block_reason: { type: String },
    },
    account_status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
      index: true,
    },
    isVerified: { type: Boolean, default: false },
    approved_status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },

  {
    timestamps: true,
  }
);
SellerSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = bcrypt.hashSync(this.password, 10);
  }
});
// COMPARE PASSWORD METHOD
SellerSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

// SellerSchema.index({ email: 1 }, { unique: true });
SellerSchema.index({ store: 1 });
export const Seller = model<ISeller>("Seller", SellerSchema);
