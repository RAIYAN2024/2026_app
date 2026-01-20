import { env } from "@/config/env";
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface JwtPayload {
  sub: string; // userId
  role: string; // user | seller | admin | etc.
  iat: number;
  exp: number;
}

export const authMiddleware = (allowedRoles: string[] = []) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      let token: string | undefined;

      // 1️ Check mobile app first: Authorization header
      const authHeader = req.headers["authorization"];
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
      }

      // 2️ If no header, check cookie (web)
      if (!token) {
        token = req.cookies.accessToken;
      }

      if (!token) {
        return res
          .status(401)
          .json({ success: false, message: "Unauthorized" });
      }
      // 3️ Verify token
      const payload = jwt.verify(token, env.ACCESS_TOKEN_SECRET) as JwtPayload;

      // 4️ Check roles
      if (allowedRoles.length && !allowedRoles.includes(payload.role)) {
        return res.status(403).json({ success: false, message: "Forbidden" });
      }

      // 5️ Attach user info
      req.user = { id: payload.sub, role: payload.role };

      next();
    } catch (err) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired token" });
    }
  };
};
