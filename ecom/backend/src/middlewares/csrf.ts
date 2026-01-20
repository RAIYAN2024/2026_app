// import { doubleCsrf } from "csrf-csrf";
// import type { Request, Response, NextFunction } from "express";
// import crypto from "crypto";
// import { envConfig } from "@/config/envConfig";

// const COOKIE_NAME = "__Host-csrf";

// export const { generateCsrfToken, doubleCsrfProtection } = doubleCsrf({
//   /* ======================
//      CORE SECURITY
//   ====================== */
//   getSecret: () => process.env.CSRF_SECRET!,
//   cookieName: COOKIE_NAME,

//   cookieOptions: {
//     httpOnly: true, // JS cannot read
//     sameSite: "strict", // Prevent cross-site send
//     secure: envConfig.NODE_ENV === "production", // HTTPS only in production
//     path: "/", // Required for __Host-
//     maxAge: 60 * 60 * 1000, // 1 hour
//   },

//   size: 64, // Strong entropy

//   /* ======================
//      TOKEN SOURCE
//   ====================== */
//   getCsrfTokenFromRequest: (req: Request) => {
//     // For API requests, expect CSRF token in header
//     return req.cookies[COOKIE_NAME] as string;
//   },

//   /* ======================
//      SESSION BINDING
//   ====================== */
//   getSessionIdentifier: (req: Request) => {
//     const userId = (req as any).user?.id;
//     const ip = req.ip;
//     const ua = req.headers["user-agent"];

//     return crypto
//       .createHash("sha256")
//       .update(`${userId ?? "anon"}|${ip}|${ua}`)
//       .digest("hex");
//   },

//   /* ======================
//      ERROR RESPONSE
//   ====================== */
//   errorConfig: {
//     statusCode: 403,
//     message: "Invalid CSRF token",
//     code: "CSRF_ERROR",
//   },
// });

// export const csrfToken = (req: Request, res: Response) => {
//   try {
//     generateCsrfToken(req, res);
//     res.status(200).json({
//       success: true,
//     });
//   } catch {
//     res.status(500).json({
//       success: false,
//       message: "Failed to generate CSRF token",
//     });
//   }
// };

// export const csrfProtection =
//   (handler: (req: Request, res: Response, next: NextFunction) => any) =>
//   (req: Request, res: Response, next: NextFunction) => {
//     doubleCsrfProtection(req, res, (err?: any) => {
//       if (err) {
//         return res.status(403).json({
//           success: false,
//           code: "request_rejected",
//           message:
//             process.env.NODE_ENV === "production"
//               ? "Request rejected"
//               : "Invalid or missing CSRF token",
//         });
//       }
//       return handler(req, res, next);
//     });
//   };

// middlewares/csrf.ts
import { envConfig } from "@/config/envConfig";
import { doubleCsrf } from "csrf-csrf";
import type { Request, Response, NextFunction } from "express";
const CSRF_SECRET = envConfig.CSRF_SECRET;
const COOKIE_NAME =
  envConfig.NODE_ENV === "production" ? "__Host-csrf-token" : "c_csrf";

export const { generateCsrfToken, doubleCsrfProtection } = doubleCsrf({
  getSecret: () => CSRF_SECRET,
  cookieName: COOKIE_NAME,
  cookieOptions: {
    httpOnly: true, // ✅ prevent JS access
    sameSite: "strict", // ✅ prevent cross-site send
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 1000, // 1 hour
  },
  size: 64,
  getCsrfTokenFromRequest: (req: Request) => {
    // read token from cookie directly instead of header
    return req.cookies[COOKIE_NAME] as string;
  },
  getSessionIdentifier: (req: Request): string => {
    return (req as any).user?.id ?? req.ip ?? "anonymous";
  },
  // getSessionIdentifier: (req: Request): string => req.ip ?? "anonymous",
  errorConfig: {
    statusCode: 403,
    message: "Invalid CSRF token. Please reload the page.",
    code: "CSRF_ERROR",
  },
});
// Endpoint to issue the token cookie
export const csrfTokenEndpoint = (req: Request, res: Response) => {
  try {
    generateCsrfToken(req, res); // sets httpOnly cookie
    // res.status(204).send(); // no body needed
    // const token = generateCsrfToken(req, res);
    res.status(200).json({ success: true });
  } catch (error) {
    // console.error("Error generating CSRF token:", error);
    res.status(500).json({ error: "Failed to generate CSRF token" });
  }
};

// ✅ Wrapper to respond with JSON errors instead of HTML/text
export const safeCsrf =
  (handler: (req: Request, res: Response, next: NextFunction) => any) =>
  (req: Request, res: Response, next: NextFunction) => {
    doubleCsrfProtection(req, res, (err?: any) => {
      if (err) {
        // console.error("❌ CSRF Error:", err.message);
        return res.status(403).json({
          success: false,
          code: "request_rejected",
          message:
            process.env.NODE_ENV === "production"
              ? "Request rejected"
              : "Invalid or missing CSRF token",
        });
      }
      return handler(req, res, next);
    });
  };
