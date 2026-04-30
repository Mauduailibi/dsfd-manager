import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const cookieName = process.env.SESSION_COOKIE_NAME || "dsfd_admin_session";

export function middleware(request: NextRequest) {
  const hasSession = request.cookies.has(cookieName);
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/dashboard") && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/login" && hasSession) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};