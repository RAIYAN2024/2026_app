import { env } from "@/config/env";
import { Otp } from "@/models/otp.model";
import { RefreshToken } from "@/models/refreshToken.model";
import { Seller } from "@/models/seller.model";
import { Shop } from "@/models/shop.model";
import {
  addDays,
  generateJTI,
  generateRefreshToken,
  hashToken,
  signAccessToken,
} from "@/utils/jwt";
import { generateOtp, hashOTP, verifyOTP } from "@/utils/otp";
import { Request, Response } from "express";
import mongoose from "mongoose";

export class SellerController {
  static async SendSignupOtp(req: Request, res: Response) {
    try {
      const { email } = req.body;
      const role = "seller";
      const type = "signup";
      const existingSeller = await Seller.findOne({ email });
      if (existingSeller) {
        return res.status(400).json({
          success: false,
          message: "Account already exists",
          code: "account_already_exists",
        });
      }
      const existingOtp = await Otp.findOne({ email, type, role });
      if (
        existingOtp &&
        existingOtp.expiresAt > new Date(Date.now() - 60 * 1000)
      ) {
        return res.status(429).json({
          success: false,
          message: "Wait before requesting new OTP",
          code: "wait_before_requesting_new_otp",
        });
      }

      const plainOtp = generateOtp();
      const hashedOtp = hashOTP(plainOtp);
      await Otp.deleteMany({ email });
      await Otp.create({
        email,
        otp: hashedOtp,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        role,
        type,
      });
      return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
        code: "otp_sent",
        otp: plainOtp,
      });
    } catch (error) {
      throw error;
    }
  }
  static async VerifySignupOtp(req: Request, res: Response) {
    try {
      const { email, otp } = req.body;
      const OtpRecord = await Otp.findOne({
        email,
        type: "signup",
        role: "seller",
      });
      if (!OtpRecord) {
        return res.status(400).json({
          success: false,
          message: "Expired OTP",
          code: "expired_otp",
        });
      }

      const isValid = verifyOTP(otp, OtpRecord.otp);
      if (!isValid) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
          code: "invalid_otp",
        });
      }
      await Otp.deleteMany({ email });
      return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
        code: "otp_verified",
      });
    } catch (error) {
      throw error;
    }
  }
  static async Signup(req: Request, res: Response) {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const { email, phone, password, store_name, seller_type } = req.body;
      const existingSeller = await Seller.findOne({ email });
      if (existingSeller) {
        return res.status(400).json({
          success: false,
          message: "Account already exists",
          code: "account_already_exists",
        });
      }

      const existingPhone = await Seller.findOne({ phone });
      if (existingPhone) {
        return res.status(400).json({
          success: false,
          message: "Phone number already exists",
          code: "phone_already_exists",
        });
      }
      const normalizedInput = store_name.en.replace(/\s+/g, "").toLowerCase();
      const existingStore = await Shop.findOne({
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

      const [shop] = await Shop.create(
        [
          {
            store_name: {
              en: store_name.en,
              bn: store_name.bn || store_name.en,
            },
            seller: seller._id,
          },
        ],
        { session }
      );
      await Seller.findByIdAndUpdate(
        seller._id,
        { shop: shop._id },
        { session }
      );

      await session.commitTransaction();
      return res.status(201).json({
        success: true,
        message: "Account created successfully",
        code: "account_created",
      });
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  static async Login(req: Request, res: Response) {
    try {
      const { identifier, password } = req.body;
      let deviceId =
        (req.headers["x-device-id"] as string) || req.cookies.device_id;

      const account = await Seller.findOne({
        $or: [{ email: identifier }, { phone: identifier }],
      });
      if (!account || !(await account.comparePassword(password))) {
        return res.status(400).json({
          success: false,
          message: "Invalid credentials",
          code: "invalid_credentials",
        });
      }
      if (account.account_status === "suspended") {
        return res.status(400).json({
          success: false,
          message: "Account is suspended",
          code: "account_suspended",
        });
      }
      if (account.account_status !== "active") {
        return res.status(400).json({
          success: false,
          message: "Account is not active",
          code: "account_not_active",
        });
      }

      if (account.block?.blocked) {
        return res.status(400).json({
          success: false,
          message: "Account is blocked",
          code: "account_blocked",
        });
      }
      if (!deviceId) {
        deviceId = generateJTI();
        res.cookie("device_id", deviceId, {
          httpOnly: true,
          secure: env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 1000 * 60 * 60 * 24 * 30, // 30 days
          path: "/", // available on all routes
        });
      }

      const accessToken = signAccessToken(
        { sub: account._id, role: account.role },
        env.ACCESS_TOKEN_SECRET,
        "seller-auth",
        "seller-hub"
      );
      const jti = generateJTI();
      const refreshPlain = generateRefreshToken();

      // Only revoke old tokens for SAME device (optional)
      await RefreshToken.updateMany(
        {
          userId: account._id,
          deviceId, // only the same device

          revokedAt: null,
          jti: { $ne: jti }, // don't revoke the new token we're about to create
        },
        {
          $set: { revokedAt: new Date(), replacedByToken: jti },
        }
      );
      await RefreshToken.create({
        jti,
        tokenHash: hashToken(refreshPlain),
        userId: account._id,
        role: account.role,
        expiresAt: addDays(30),
        deviceId,
        ip: req.ip,
        userAgent: req.get("user-agent"),
      });
      if (req.headers["x-client-type"] === "mobile") {
        return res.status(200).json({
          success: true,
          message: "Login successful",
          code: "login_successful",
          accessToken,
          refreshToken: refreshPlain,
        });
      } else {
        res.cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
        });
        res.cookie("refreshToken", refreshPlain, {
          httpOnly: true,
          secure: env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return res.status(200).json({
          success: true,
          message: "Login successful",
          code: "login_successful",
        });
      }
    } catch (error) {
      throw error;
    }
  }
  static async RefreshToken(req: Request, res: Response) {
    try {
      const refreshPlain = req.cookies.refreshToken || req.body.refreshToken;
      const deviceId =
        req.cookies.device_id || (req.headers["x-device-id"] as string);
      // 4️⃣ ROTATE refresh token
      const newJti = generateJTI();
      const newRefreshPlain = generateRefreshToken();
      const newRefreshHash = hashToken(newRefreshPlain);
      if (!refreshPlain || !deviceId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
          code: "unauthorized",
        });
      }

      const tokenHash = hashToken(refreshPlain);
      const storedToken = await RefreshToken.findOne({
        tokenHash,
        deviceId,
        revokedAt: null,
      });
      if (!storedToken) {
        await RefreshToken.updateMany(
          { deviceId },
          { $set: { revokedAt: new Date(), replacedByToken: newJti } }
        );
        return res.status(401).json({
          success: false,
          message: "Token revoked or not found",
          code: "token_revoked_or_not_found",
        });
      }

      if (storedToken.expiresAt < new Date()) {
        return res.status(401).json({
          success: false,
          message: "Token expired",
          code: "token_expired",
        });
      }

      // 5️⃣ Revoke old token
      storedToken.revokedAt = new Date();
      storedToken.replacedByToken = newJti;
      await storedToken.save();

      // 6️⃣ Save new refresh token
      await RefreshToken.create({
        tokenHash: newRefreshHash,
        jti: newJti,
        userId: storedToken.userId,
        role: storedToken.role,
        deviceId,
        expiresAt: addDays(30),
        ip: req.ip,
        userAgent: req.get("user-agent"),
      });

      // 7️⃣ Generate new access token
      const newAccessToken = signAccessToken(
        {
          sub: storedToken.userId,
          role: storedToken.role,
        },
        env.ACCESS_TOKEN_SECRET,
        "seller-auth",
        "seller-hub"
      );

      if (req.headers["x-client-type"] === "mobile") {
        return res.status(200).json({
          success: true,
          message: "Token refreshed",
          code: "token_refreshed",
          accessToken: newAccessToken,
          refreshToken: newRefreshPlain,
        });
      } else {
        res.cookie("accessToken", newAccessToken, {
          httpOnly: true,
          secure: env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
        });
        res.cookie("refreshToken", newRefreshPlain, {
          httpOnly: true,
          secure: env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return res.status(200).json({
          success: true,
          message: "Token refreshed",
          code: "token_refreshed",
        });
      }
    } catch (error: any) {
      console.log(error?.message);
      throw error;
    }
  }

  static async Logout(req: Request, res: Response) {
    try {
      const refreshPlain = req.cookies.refreshToken || req.body.refreshToken;
      const deviceId =
        req.cookies.deviceId || (req.headers["x-device-id"] as string);
      if (!refreshPlain || !deviceId) {
        return res.status(400).json({
          success: false,
          message: "Missing refresh token or deviceId",
        });
      }
      // Hash token to match DB
      const tokenHash = hashToken(refreshPlain);
      // Find and revoke token for this device
      const token = await RefreshToken.findOne({
        tokenHash,
        deviceId,
        revokedAt: null,
      });
      if (token) {
        token.revokedAt = new Date();
        await token.save();
      }
      res.clearCookie("accessToken");
      res.clearCookie("refreshToken");
      return res.status(200).json({
        success: true,
        message: "Logged out successfully",
        code: "logged_out",
      });
    } catch (error) {
      throw error;
    }
  }

  static async GetMe(req: Request, res: Response) {
    try {
      const seller = await Seller.findById(req.user?.id);
      const store = await Shop.findOne({ seller: req.user?.id });
      if (!seller) {
        return res.status(404).json({
          success: false,
          message: "Seller not found",
          code: "seller_not_found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Seller found",
        code: "seller_found",
        seller,
        store,
      });
    } catch (error) {
      throw error;
    }
  }
}
