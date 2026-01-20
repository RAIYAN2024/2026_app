// import { NextRequest, NextResponse } from "next/server";
// import { jwtVerify } from "jose";

// const ACCESS_SECRET = new TextEncoder().encode(process.env.ACCESS_SECRET!);

// // All protected route prefixes
// const PROTECTED_PREFIXES = ["/apps", "/web", "/category"];

// // Public routes (login/signup/landing)
// const PUBLIC_ROUTES = ["/", "/apps/seller/login", "/apps/seller/signup"];

// export default async function middleware(req: NextRequest) {
//   const { pathname, origin } = req.nextUrl;

//   const isProtectedRoute = PROTECTED_PREFIXES.some(
//     (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
//   );

//   const isPublicRoute = PUBLIC_ROUTES.some(
//     (route) => pathname === route || pathname.startsWith(`${route}/`)
//   );

//   const token = req.cookies.get("accessToken")?.value;

//   let user = null;
//   if (token) {
//     try {
//       const { payload } = await jwtVerify(token, ACCESS_SECRET);
//       user = payload;
//     } catch {
//       user = null;
//     }
//   }

//   /* 1️⃣ Unauthenticated → Protected Route */
//   if (isProtectedRoute && !user && !isPublicRoute) {
//     const loginUrl = new URL("/apps/seller/login", origin);
//     loginUrl.searchParams.set("redirect_url", pathname);

//     const res = NextResponse.redirect(loginUrl);
//     res.cookies.delete("accessToken");
//     return res;
//   }

//   /* 2️⃣ Authenticated → Public Route */
//   if (isPublicRoute && user) {
//     return NextResponse.redirect(new URL("/apps/home/new", origin));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/((?!api|_next|.*\\..*).*)"],
// };
// import { NextRequest, NextResponse } from "next/server";
// import { jwtVerify } from "jose";

// const ACCESS_SECRET = new TextEncoder().encode(process.env.ACCESS_SECRET!);

// const PROTECTED_PREFIXES = ["/apps", "/apps/dashboard", "/web", "/category"];

// const PUBLIC_ROUTES = ["/", "/apps/seller/login", "/apps/seller/signup"];

// export default async function proxy(req: NextRequest) {
//   const { pathname, origin } = req.nextUrl;

//   // 1️⃣ Allow public routes
//   if (PUBLIC_ROUTES.includes(pathname)) return NextResponse.next();

//   // 2️⃣ Check if path is protected
//   const isProtected = PROTECTED_PREFIXES.some(
//     (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
//   );

//   if (!isProtected) return NextResponse.next();

//   const token = req.cookies.get("accessToken")?.value;

//   // 3️⃣ If token exists, verify signature only
//   if (token) {
//     try {
//       // ✅ Verify signature only; ignore expiration
//       await jwtVerify(token, ACCESS_SECRET, { ignoreExp:true });
//     } catch {
//       // Fake/tampered token → delete cookie & redirect
//       const res = redirectToLogin(origin, pathname);
//       res.cookies.delete("accessToken");
//       return res;
//     }
//   } else {
//     return NextResponse.redirect("/apps/seller/login");
//   }

//   // 4️⃣ If token missing or expired → let request pass
//   //    Client-side RTK Query handles refresh automatically
//   return NextResponse.next();
// }

// function redirectToLogin(origin: string, pathname: string) {
//   const loginUrl = new URL("/apps/seller/login", origin);
//   loginUrl.searchParams.set("redirect_url", pathname);
//   return NextResponse.redirect(loginUrl);
// }

// export const config = {
//   matcher: ["/((?!api|_next|.*\\..*).*)"],
// };

import { NextRequest, NextResponse } from "next/server";
import { jwtVerify, errors } from "jose";

const ACCESS_SECRET = new TextEncoder().encode(process.env.ACCESS_SECRET!);

const PROTECTED_PREFIXES = ["/apps", "/web", "/category"];
const PUBLIC_ROUTES = ["/", "/apps/seller/login", "/apps/seller/signup"];

export default async function middleware(req: NextRequest) {
  const { pathname, origin } = req.nextUrl;

  // 1️⃣ Allow public routes
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  // 2️⃣ Check protected routes
  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtected) return NextResponse.next();

  const accessToken = req.cookies.get("accessToken")?.value;
  const refreshToken = req.cookies.get("refreshToken")?.value;

  // 3️⃣ No tokens at all → redirect
  if (!accessToken && !refreshToken) {
    return redirectToLogin(origin, pathname);
  }

  // 4️⃣ Access token exists → verify
  if (accessToken) {
    try {
      await jwtVerify(accessToken, ACCESS_SECRET);
      return NextResponse.next(); // ✅ valid token
    } catch (err) {
      // 🔄 expired token → allow (RTK will refresh)
      if (err instanceof errors.JWTExpired && refreshToken) {
        console.log("expired token");
        return NextResponse.next();
      }

      // ❌ invalid token AND no refresh → redirect
      if (!refreshToken) {
        const res = redirectToLogin(origin, pathname);
        res.cookies.delete("accessToken");
        return res;
      }

      // invalid access but refresh exists → allow
      return NextResponse.next();
    }
  }

  // 5️⃣ No access token but refresh exists → allow
  return NextResponse.next();
}

function redirectToLogin(origin: string, pathname: string) {
  const loginUrl = new URL("/apps/seller/login", origin);
  loginUrl.searchParams.set("redirect_url", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!api|backend|_next|.*\\..*).*)"],
};
