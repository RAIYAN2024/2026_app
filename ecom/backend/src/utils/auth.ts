import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateJTI = () => crypto.randomUUID();
export const generateAccessToken = (
  userId: string,
  jti: string,
  role: string,
  deviceType: "web" | "mobile"
) => {
  const audience = deviceType === "web" ? "web-users" : "mobile-users";
  return jwt.sign(
    {
      sub: userId, // ✅ user identity
      jti, // ✅ session id
      role, // ✅ role
      type: "access",
    },
    process.env.JWT_SECRET!,
    {
      expiresIn: "15m",
      algorithm: "HS256",
      issuer: "your-app-name",
      audience,
    }
  );
};
export const generateRefreshToken = (
  userId: string,
  jti: string,
  role: string,
  deviceId: string,
  deviceType: "web" | "mobile"
) => {
  const audience = deviceType === "web" ? "web-users" : "mobile-users";
  return jwt.sign(
    {
      sub: userId,
      jti,
      role,
      deviceId,
      type: "refresh",
    },
    process.env.JWT_SECRET!,
    {
      expiresIn: "7d",
      algorithm: "HS256",
      issuer: "your-app-name",
      audience,
    }
  );
};

export const hashToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");
