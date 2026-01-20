import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload as JwtLibPayload } from "jsonwebtoken";
import { RefreshToken } from "@/models/refreshToken.model";

/* ---------------- TYPES ---------------- */

interface JwtPayload extends JwtLibPayload {
  sub: string;
  jti: string;
  role: string;
  type?: string;
}

/* ---------------- MIDDLEWARE ---------------- */

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // let token: string | undefined;

    // // 1️⃣ Authorization header (mobile / API clients)
    // const authHeader = req.headers.authorization;
    // if (authHeader?.startsWith("Bearer ")) {
    //   token = authHeader.split(" ")[1];
    // }

    // // 2️⃣ httpOnly cookie (browser clients)
    // if (!token && req.cookies?.accessToken) {
    //   token = req.cookies.accessToken;
    // }

    const token = req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!, {
      algorithms: ["HS256"],
      issuer: "your-app-name",
      audience: "your-app-users",
    }) as JwtPayload;

    if (decoded.type !== "access") {
      return res.status(401).json({ message: "Invalid token type" });
    }

    const session = await RefreshToken.findOne({
      jti: decoded.jti,
      userId: decoded.sub,
      revoked: false,
      expiresAt: { $gt: new Date() },
    }).lean();

    if (!session) {
      return res.status(401).json({ message: "Session revoked" });
    }

    req.auth = {
      id: decoded.sub,
      role: decoded.role,
      jti: decoded.jti,
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
