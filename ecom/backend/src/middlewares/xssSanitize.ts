import { Request, Response, NextFunction } from "express";
import xss from "xss";
import mongoSanitize from "mongo-sanitize";

/**
 * Check plain object (not Date, Buffer, ObjectId, etc.)
 */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Object.prototype.toString.call(value) === "[object Object]";
}

/**
 * Fields that must NEVER be modified
 */
const SKIP_FIELDS = new Set([
  "password",
  "confirmPassword",
  "otp",
  "token",
  "refreshToken",
  "accessToken",
  "csrfToken",
  "csrf_token",
  "csrf_token_value",
]);

/**
 * Recursively sanitize strings for XSS
 */
function sanitizeXSS(obj: unknown): void {
  if (!obj) return;

  if (Array.isArray(obj)) {
    obj.forEach(sanitizeXSS);
    return;
  }

  if (!isPlainObject(obj)) return;

  for (const key of Object.keys(obj)) {
    if (SKIP_FIELDS.has(key)) continue;

    const value = obj[key];

    if (typeof value === "string") {
      obj[key] = xss(value, {
        whiteList: {}, // remove ALL html tags
        stripIgnoreTag: true,
        stripIgnoreTagBody: ["script"],
      });
    } else if (typeof value === "object" && value !== null) {
      sanitizeXSS(value);
    }
  }
}

/**
 * Combined XSS + NoSQL sanitize middleware
 */
export function sanitizeMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  /**
   * 🛡️ NoSQL Injection Protection
   * Removes: $gt, $ne, $where, $in, etc.
   */
  if (req.body) {
    req.body = mongoSanitize(req.body);
  }

  if (req.params) {
    req.params = mongoSanitize(req.params);
  }

  /**
   * ❌ DO NOT sanitize req.query
   * - getter-only in modern Express
   * - breaks pagination & filters
   */

  /**
   * 🧼 XSS Protection (BODY only)
   */
  sanitizeXSS(req.body);

  next();
}
