import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
const SellerSchema = new Schema<ISeller>(
  {
    shopId: { type: Schema.Types.ObjectId, ref: "Shop" },
    parentId: { type: Schema.Types.ObjectId, ref: "Seller" },
    ownerId: { type: String },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    name: { type: String },
    password: { type: String, required: true },
    isOwner: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    verified: { type: Boolean, default: false },
    verifiedAt: { type: Date },
    suspendedAt: { type: Date },
    suspendedUntil: { type: Date },
    blockedAt: { type: Date },
    unblockedAt: { type: Date },
    statusReason: { type: String },
    roles: { type: Number, default: 4 },
    type: { type: String, enum: ["Seller", "Sub_Account"], default: "Seller" },
    accountStatus: {
      type: String,
      enum: [
        "active",
        "inactive",
        "blocked",
        "suspended",
        "onboarding",
        "pending",
      ],
      default: "onboarding",
    },
    accountType: {
      type: String,
      enum: ["Individual", "Business"],
      default: "Individual",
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
export const Seller = model<ISeller>("Seller", SellerSchema);
