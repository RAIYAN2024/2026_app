import { Env } from "@/config/env";
import { RefreshToken } from "@/models/refreshToken.model";
import { Seller } from "@/models/seller.model";
import { Shop } from "@/models/shop.model";
import RandomID from "@/utils/randomId";
import crypto from "crypto";
import {
  addDays,
  generateRefreshToken,
  hashToken,
  signAccessToken,
} from "@/utils/token";
import { getUserAgentHash } from "@/utils/userAgent";
import { Request, Response } from "express";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
export class SellerController {
  static async createSeller(req: Request, res: Response) {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const { email, phone, password, accountType, storeName } = req.body;
      const ownerId = RandomID(12, "number");
      const [seller] = await Seller.create(
        [
          {
            email,
            phone,
            password,
            accountType,
            ownerId,
          },
        ],
        { session },
      );
      const [shop] = await Shop.create(
        [
          {
            sellerId: seller._id,
            storeName,
            ownerId,
            isMall: accountType === "Business",
          },
        ],
        { session },
      );

      await Seller.updateOne(
        { _id: seller._id },
        { shopId: shop._id },
        { session },
      );
      await session.commitTransaction();
      return res.status(201).json({ seller, shop });
    } catch (error: any) {
      await session.abortTransaction();
      return res.status(500).json({ error: error.message });
    } finally {
      await session.endSession();
    }
  }

  //   static async Login(req: Request, res: Response) {
  //     try {
  //       const { identifier, password } = req.body;
  //       const deviceId = req.cookies.deviceId || req.headers["x-device-id"];
  //       const account = await Seller.findOne({
  //         $or: [{ email: identifier }, { phone: identifier }],
  //       });
  //       if (!account || !(await account.comparePassword(password))) {
  //         return res.status(400).json({
  //           success: false,
  //           message: "Invalid credentials",
  //           code: "invalid_credentials",
  //         });
  //       }

  //       const jti = uuidv4();
  //       if (!deviceId) {
  //         res.cookie("deviceId", jti, {
  //           httpOnly: true,
  //           secure: Env.NODE_ENV === "production",
  //           sameSite: "strict",
  //           maxAge: 1000 * 60 * 60 * 24 * 30,
  //           path: "/",
  //         });
  //       }
  //       const accessToken = signAccessToken(
  //         {
  //           userId: account._id,
  //           userType: "seller",
  //           roles: account.roles,
  //         },
  //         Env.JWT_SECRET,
  //         Env.CLIENT_URL,
  //         "seller"
  //       );
  //       const refreshPlain = generateRefreshToken();
  //       const uaHash = getUserAgentHash(req);

  //       // Only revoke old tokens for SAME device (optional)
  //       await RefreshToken.updateMany(
  //         {
  //           userId: account._id,
  //           deviceId, // only the same device

  //           revokedAt: null,
  //           jti: { $ne: jti }, // don't revoke the new token we're about to create
  //         },
  //         {
  //           $set: { revokedAt: new Date(), revokedBy: "New Login" },
  //         }
  //       );
  //       await RefreshToken.create({
  //         jti,
  //         tokenHash: hashToken(refreshPlain),
  //         userId: account._id,
  //         userType: "seller",
  //         deviceId,
  //         expiresAt: addDays(30),
  //         ip: req.ip,
  //         userAgentHash: uaHash,
  //       });

  //       if (req.headers["x-client-type"] === "Mobile_App") {
  //         return res.status(200).json({
  //           success: true,
  //           message: "Login successful",
  //           code: "login_successful",
  //           accessToken,
  //           refreshToken: refreshPlain,
  //         });
  //       } else {
  //         res.cookie("accessToken", accessToken, {
  //           httpOnly: true,
  //           secure: Env.NODE_ENV === "production",
  //           sameSite: "strict",
  //           maxAge: 15 * 60 * 1000, // 15 minutes
  //           path: "/",
  //         });

  //         res.cookie("refreshToken", refreshPlain, {
  //           httpOnly: true,
  //           secure: Env.NODE_ENV === "production",
  //           sameSite: "strict",
  //           maxAge: 1000 * 60 * 60 * 24 * 30, // 30 days
  //           path: "/",
  //         });
  //         res.status(200).json({
  //           success: true,
  //           message: "Login successful",
  //           code: "login_successful",
  //         });
  //       }
  //     } catch (error: any) {
  //       return res.status(500).json({ error: error.message });
  //     }
  //   }

  static async Login(req: Request, res: Response) {
    try {
      const { identifier, password } = req.body;

      // Get deviceId from cookie (web) or header (mobile)
      let deviceId =
        req.cookies.deviceId || (req.headers["x-device-id"] as string);
      const uaHash = getUserAgentHash(req);

      // Find account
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

      // Generate new jti and refresh token
      const jti = uuidv4();
      const refreshPlain = generateRefreshToken();

      // If no deviceId (web first-time login), generate one
      if (!deviceId) {
        deviceId = crypto.randomBytes(16).toString("hex");
        res.cookie("deviceId", deviceId, {
          httpOnly: true,
          secure: Env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
          path: "/",
        });
      }

      const hashedDeviceId = hashToken(deviceId);

      // Revoke old tokens for this device
      await RefreshToken.updateMany(
        {
          userId: account._id,
          deviceId: hashedDeviceId,
          revokedAt: null,
          jti: { $ne: jti },
        },
        { $set: { revokedAt: new Date(), revokedBy: "New Login" } },
      );

      // Save new refresh token
      await RefreshToken.create({
        jti,
        tokenHash: hashToken(refreshPlain),
        userId: account._id,
        userType: "Seller",
        deviceId: hashedDeviceId,
        expiresAt: addDays(30),
        ip: req.ip,
        userAgentHash: uaHash,
      });

      // Create access token
      const accessToken = signAccessToken(
        {
          userId: account._id.toString(),
          userType: "Seller",
          roles: account.roles,
        },
        Env.JWT_SECRET,
        "auth-service",
        "seller-hub",
      );

      // Mobile App response
      if (req.headers["x-client-type"] === "Mobile_App") {
        return res.status(200).json({
          success: true,
          message: "Login successful",
          code: "login_successful",
          accessToken,
          refreshToken: refreshPlain,
        });
      }

      // Web response: set cookies
      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: Env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60 * 1000, // 15 mins
        path: "/",
      });
      res.cookie("refreshToken", refreshPlain, {
        httpOnly: true,
        secure: Env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        path: "/",
      });

      return res.status(200).json({
        success: true,
        message: "Login successful",
        code: "login_successful",
      });
    } catch (error: any) {
      console.error("Login error:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
  static async Logout(req: Request, res: Response) {}
  //   static async RefreshToken(req: Request, res: Response) {
  //     try {
  //       const refreshPlain =
  //         req.cookies.refreshToken || req.headers["x-refresh-token"];
  //       const deviceId = req.cookies.deviceId || req.headers["x-device-id"];

  //       const newJti = uuidv4();
  //       const newRefreshPlain = generateRefreshToken();
  //       const newRefreshHash = hashToken(newRefreshPlain);
  //       if (!refreshPlain || !deviceId) {
  //         return res.status(400).json({
  //           success: false,
  //           message: "Invalid refresh token",
  //           code: "invalid_refresh_token",
  //         });
  //       }
  //       const tokenHash = hashToken(refreshPlain);
  //       const uaHash = getUserAgentHash(req);
  //       const storeToken = await RefreshToken.findOne({
  //         tokenHash,
  //         deviceId,
  //         revokedAt: null,
  //       });

  //       if (!storeToken) {
  //         await RefreshToken.updateMany(
  //           { deviceId },
  //           { $set: { revokedAt: new Date(), replacedByToken: "Rotate" } }
  //         );
  //         return res.status(401).json({
  //           success: false,
  //           message: "Token revoked or not found",
  //           code: "token_revoked_or_not_found",
  //         });
  //       }
  //       if (storeToken.expiresAt < new Date()) {
  //         return res.status(401).json({
  //           success: false,
  //           message: "Token expired",
  //           code: "token_expired",
  //         });
  //       }

  //       if (storeToken.userAgentHash !== uaHash) {
  //         await RefreshToken.updateMany(
  //           { userId: storeToken.userId },
  //           { revokedAt: new Date(), replacedByToken: "SecurityBreach" }
  //         );
  //         return res.status(401).json({
  //           success: false,
  //           message: "Device Mismatch",
  //           code: "device_mismatch",
  //         });
  //       }

  //       storeToken.revokedAt = new Date();
  //       storeToken.replacedByToken = "Rotate";
  //       await storeToken.save();

  //       await RefreshToken.create({
  //         tokenHash: newRefreshHash,
  //         jti: newJti,
  //         userId: storeToken.userId,
  //         userType: "seller",
  //         deviceId,
  //         expiresAt: addDays(30),
  //         ip: req.ip,
  //         userAgentHash: uaHash,
  //       });

  //       const seller = await Seller.findById(storeToken.userId);
  //       const newAccessToken = signAccessToken(
  //         {
  //           userId: storeToken.userId,
  //           role: "seller",
  //           roles: seller?.roles,
  //         },
  //         Env.JWT_SECRET,
  //         Env.CLIENT_URL,
  //         "seller"
  //       );
  //       if (req.headers["x-client-type"] === "Mobile_App") {
  //         return res.status(200).json({
  //           success: true,
  //           message: "Token refreshed",
  //           code: "token_refreshed",
  //           accessToken: newAccessToken,
  //           refreshToken: newRefreshPlain,
  //         });
  //       } else {
  //         res.cookie("accessToken", newAccessToken, {
  //           httpOnly: true,
  //           secure: Env.NODE_ENV === "production",
  //           sameSite: "strict",
  //           maxAge: 15 * 60 * 1000,
  //         });
  //         res.cookie("refreshToken", newRefreshPlain, {
  //           httpOnly: true,
  //           secure: Env.NODE_ENV === "production",
  //           sameSite: "strict",
  //           maxAge: 7 * 24 * 60 * 60 * 1000,
  //         });
  //         return res.status(200).json({
  //           success: true,
  //           message: "Token refreshed",
  //           code: "token_refreshed",
  //         });
  //       }
  //     } catch (error: any) {
  //       return res.status(500).json({ error: error.message });
  //     }
  //   }

  static async RefreshToken(req: Request, res: Response) {
    try {
      const refreshPlain =
        req.cookies.refreshToken || req.headers["x-refresh-token"];
      const deviceId =
        req.cookies.deviceId || (req.headers["x-device-id"] as string);
      console.log("Rotate");
      if (!refreshPlain || !deviceId) {
        return res.status(400).json({
          success: false,
          message: "Invalid refresh request",
          code: "invalid_refresh_token",
        });
      }

      const tokenHash = hashToken(refreshPlain);
      const uaHash = getUserAgentHash(req);
      const hashDeviceId = hashToken(deviceId);
      const stored = await RefreshToken.findOne({
        tokenHash,
        deviceId: hashDeviceId,
        revokedAt: null,
      });

      // 🔥 Refresh token reuse / replay detection
      if (!stored) {
        await RefreshToken.updateMany(
          { deviceId: hashDeviceId, revokedAt: null },
          { revokedAt: new Date(), revokedBy: "SecurityBreach" },
        );

        return res.status(401).json({
          success: false,
          message: "Refresh token reuse detected",
          code: "token_reuse_detected",
        });
      }

      // ⏳ Expired
      if (stored.expiresAt < new Date()) {
        stored.revokedAt = new Date();
        stored.revokedBy = "Expired";
        await stored.save();

        return res.status(401).json({
          success: false,
          message: "Refresh token expired",
          code: "token_expired",
        });
      }

      // 🔍 Soft UA validation (DO NOT hard-fail)
      if (stored.userAgentHash !== uaHash) {
        await RefreshToken.updateOne(
          { _id: stored._id },
          { $set: { lastUaMismatchAt: new Date() } },
        );
      }

      // 🔁 Rotate refresh token
      stored.revokedAt = new Date();
      stored.revokedBy = "Rotate";
      await stored.save();

      const seller = await Seller.findById(stored.userId);

      // 🔒 Re-check seller state
      // if (!seller || !seller.isActive || seller.accountStatus !== "active") {
      //   await RefreshToken.updateMany(
      //     { userId: stored.userId },
      //     { revokedAt: new Date(), revokedBy: "Admin" },
      //   );

      //   return res.status(403).json({
      //     success: false,
      //     message: "Account disabled",
      //     code: "account_disabled",
      //   });
      // }

      // 🆕 Create new refresh token
      const newRefreshPlain = generateRefreshToken();

      await RefreshToken.create({
        tokenHash: hashToken(newRefreshPlain),
        jti: uuidv4(),
        userId: stored.userId,
        userType: "Seller",
        deviceId: hashDeviceId,
        userAgentHash: uaHash,
        expiresAt: addDays(30),
        ip: req.ip,
      });

      // 🎟️ Issue new access token
      const newAccessToken = signAccessToken(
        {
          userId: seller?._id.toString(),
          userType: "Seller",
          roles: seller?.roles,
        },
        Env.JWT_SECRET,
        "auth-service",
        "seller-hub",
      );

      // 📱 Mobile
      if (req.headers["x-client-type"] === "Mobile_App") {
        return res.status(200).json({
          success: true,
          accessToken: newAccessToken,
          refreshToken: newRefreshPlain,
        });
      }

      // 🌐 Web
      res.cookie("accessToken", newAccessToken, {
        httpOnly: true,
        secure: Env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60 * 1000,
      });

      res.cookie("refreshToken", newRefreshPlain, {
        httpOnly: true,
        secure: Env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({
        success: true,
        message: "Token refreshed",
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async SellerAccount(req: Request, res: Response) {
    try {
      const seller = await Seller.findById(req.user?.userId);
      const store = await Shop.findById(seller?.shopId);
      const staff = await Seller.findOne({ type: "Sub_account" });
      res.status(200).json({ success: true, data: { seller, store, staff } });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}
