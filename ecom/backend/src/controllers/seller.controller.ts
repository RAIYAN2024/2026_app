import { envConfig } from "@/config/envConfig";
import { Seller } from "@/models/seller.model";
import { Store } from "@/models/store.model";
// import { UAParser } from "ua-parser-js";
import { generateAccessToken, generateJTI, hashToken } from "@/utils/auth";
import { Request, Response } from "express";
import mongoose from "mongoose";
import crypto from "crypto";
import { RefreshToken } from "@/models/refreshToken.model";
import { generateCsrfToken } from "@/middlewares/csrf";
async function createSeller(req: Request, res: Response) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { email, phone, password, store_name, seller_type } = req.body;
    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return res.status(400).json({
        success: false,
        message: "The seller account already exists",
        code: "seller_exists",
      });
    }
    const existingPhone = await Seller.findOne({ phone });
    if (existingPhone) {
      return res.status(400).json({
        success: false,
        message: "The phone number already exists",
        code: "phone_exists",
      });
    }
    const normalizedInput = store_name.en.replace(/\s+/g, "").toLowerCase();
    const existingStore = await Store.findOne({
      $expr: {
        $eq: [
          {
            $toLower: {
              $replaceAll: {
                input: "$store_name.en",
                find: " ",
                replacement: "",
              },
            },
          },
          normalizedInput,
        ],
      },
    }).session(session);
    if (existingStore) {
      return res.status(400).json({
        success: false,
        message: "The store name already exists",
        code: "store_exists",
      });
    }

    const [seller] = await Seller.create(
      [
        {
          email,
          phone,
          password,
          seller_type,
        },
      ],
      { session }
    );

    const [store] = await Store.create([
      {
        store_name: { en: store_name.en, bn: store_name.bn || store_name.en },
        seller: seller._id,
      },
    ]);
    await Seller.findByIdAndUpdate(
      seller._id,
      { store: store._id },
      { session }
    );
    await session.commitTransaction();
    res.status(201).json({
      success: true,
      message: "Seller created successfully",
      code: "seller_created",
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
    await session.abortTransaction();
  } finally {
    session.endSession();
  }
}
async function loginSeller(req: Request, res: Response) {
  try {
    const { identifier, password, deviceId, deviceType } = req.body;
    const seller = await Seller.findOne({
      $or: [{ email: identifier }, { phone: identifier }],
    });
    if (!seller) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
        code: "invalid_credentials",
      });
    }
    if (!(await seller.comparePassword(password))) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
        code: "invalid_credentials",
      });
    }
    if (seller.block.blocked) {
      return res.status(400).json({
        success: false,
        message: "Your account is blocked",
        code: "account_blocked",
      });
    }
    if (seller.suspension.suspended) {
      return res.status(400).json({
        success: false,
        message: "Your account is suspended",
        code: "account_suspended",
      });
    }

    // 🔴 SAME DEVICE LOGIN → REVOKE OLD REFRESH TOKEN
    await RefreshToken.updateMany(
      {
        userId: seller._id,
        deviceId,
        revoked: false,
      },
      {
        $set: {
          revoked: true,
          replacedByToken: "new-login",
        },
      }
    );
    generateCsrfToken(req, res);
    const jti = generateJTI();
    const accessToken = generateAccessToken(
      seller._id.toString(), // ✅ userId
      jti,
      seller.role, // ✅ seller | staff
      deviceType
    );
    const refreshPlain = crypto.randomBytes(64).toString("hex");
    await RefreshToken.create({
      jti,
      tokenHash: hashToken(refreshPlain),
      deviceId,
      userId: seller._id,
      role: seller.role,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      replacedByToken: undefined,
      revoked: false,
    });
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: envConfig.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshPlain, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(200).json({
      success: true,
      message: "Seller logged in successfully",
      code: "seller_logged_in",
      //   accessToken,
    });
  } catch (error: any) {
    console.log(error.message);
  }
}
async function DeleteSeller(req: Request, res: Response) {
  try {
    const user = req.auth;
    const role = user?.role;
    if (role !== "seller") {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this account",
        code: "unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      message: "Seller deleted successfully",
      code: "seller_deleted",
    });
  } catch (error: any) {}
}
async function Me(req: Request, res: Response) {
  try {
    const id = req.auth!.id.toString();
    const seller = await Seller.findOne({ _id: id }).select("-password").lean();
    const store = await Store.findOne({ seller: seller?._id })
      .select("-seller")
      .lean();

    res.status(200).json({ success: true, data: { seller, store } });
  } catch (error: any) {
    console.log(error);
  }
}
export default { createSeller, loginSeller, DeleteSeller, Me };
