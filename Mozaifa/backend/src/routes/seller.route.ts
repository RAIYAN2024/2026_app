import { SellerController } from "@/controllers/seller.controller";
import { authMiddleware } from "@/middlewares/auth";
import { Router } from "express";

const router = Router();
router.post("/send-signup-otp", SellerController.SendSignupOtp);
router.post("/verify-signup-otp", SellerController.VerifySignupOtp);
router.post("/signup", SellerController.Signup);
router.post("/login", SellerController.Login);
router.post("/refresh-token", SellerController.RefreshToken);
router.get(
  "/me",
  authMiddleware(["seller", "sub_seller"]),
  SellerController.GetMe
);

export default router;
