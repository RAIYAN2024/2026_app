import jwt from "jsonwebtoken";
import crypto from "crypto";
export const signAccessToken = (
  payload: object,
  secret: string,
  issuer: string,
  audience: string,
) =>
  jwt.sign(payload, secret, {
    expiresIn: "30m",
    issuer,
    audience,
  });
export const generateRefreshToken = () =>
  crypto.randomBytes(64).toString("hex");

export const hashToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");
export const hashUserAgent = (ua: string) => hashToken(ua || "unknown");
export const addDays = (days: number) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000);
