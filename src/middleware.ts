import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const secret = process.env.NEXTAUTH_SECRET || "growthora-dashboard-secret-key-change-in-prod";

  // Check both secure and standard cookie names (vital for mobile/LAN vs HTTPS production)
  const hasSecureCookie = req.cookies.has("__Secure-next-auth.session-token");
  let token = await getToken({
    req,
    secret,
    cookieName: hasSecureCookie ? "__Secure-next-auth.session-token" : "next-auth.session-token",
    secureCookie: hasSecureCookie,
  });

  if (!token) {
    token = await getToken({
      req,
      secret,
      cookieName: hasSecureCookie ? "next-auth.session-token" : "__Secure-next-auth.session-token",
      secureCookie: !hasSecureCookie,
    });
  }

  // If visiting login page:
  if (pathname.startsWith("/dashboard/login")) {
    // If already logged in, redirect to dashboard
    if (token) {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
    }
    return NextResponse.next();
  }

  // Protect all other dashboard routes:
  if (!token) {
    const signInUrl = new URL("/dashboard/login", req.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
