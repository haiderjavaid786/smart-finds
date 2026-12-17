import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Cookie presence is only a navigation hint; the D1-backed API validates the session.
  const sessionCookie =
    request.cookies.get("better-auth.session_token")?.value ||
    request.cookies.get("__Secure-better-auth.session_token")?.value;
  if (!sessionCookie) {
    const redirectUrl = new URL("/", request.url);
    redirectUrl.searchParams.set("auth", "required");
    return NextResponse.redirect(redirectUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*"],
};
