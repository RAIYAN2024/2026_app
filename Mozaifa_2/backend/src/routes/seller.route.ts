import { SellerController } from "@/controllers/seller.controller";
import { Router } from "express";
import { authRole } from "@/middlewares/auth";
const router = Router();
router.post("/signup", SellerController.createSeller);
router.post("/login", SellerController.Login);
router.post("/refresh", SellerController.RefreshToken);
router.get("/account", authRole("Seller"), SellerController.SellerAccount);
export default router;
