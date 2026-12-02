import { NextRequest, NextResponse } from "next/server";

import { verifyAdminAccessToken } from "@/lib/adminAuth";
import { ADMIN_SESSION_COOKIE } from "@/lib/adminSessionCookie";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginRoute = pathname === "/login";

  if (!isAdminRoute && !isLoginRoute) {
    return NextResponse.next();
  }

  const accessToken = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const authenticated = await verifyAdminAccessToken(accessToken);

  if (isAdminRoute && !authenticated) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("next", pathname);

    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(ADMIN_SESSION_COOKIE);
    return response;
  }

  if (isLoginRoute && authenticated) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
