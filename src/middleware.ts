import { NextResponse, NextRequest } from "next/server";
import { isPublicPage, isLegacyRedirect, localeFromPath } from "@/lib/seo/routes";
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "") || "/";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-lc-locale", localeFromPath(path));
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Language", localeFromPath(path));
  if (!isPublicPage(path) && !isLegacyRedirect(path) && !path.startsWith("/api/studio-media/") && !/\.[a-z0-9]+$/i.test(path)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|assets/|logo/|slider/|og/).*)"] };
