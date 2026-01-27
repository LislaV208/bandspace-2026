import {
  isPublicRoute,
  LOGIN_ROUTE,
  ROOT_ROUTE,
  SESSION_COOKIE_NAME,
} from "@/lib/routes";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const session = request.cookies.get(SESSION_COOKIE_NAME);
  const { pathname } = request.nextUrl;

  const isPublic = isPublicRoute(pathname);

  console.log(
    "Proxying request:",
    pathname,
    session ? "Logged In" : "Logged Out"
  );

  // 1. Public Routes Logic
  if (isPublic) {
    // Edge Case: Zalogowany użytkownik wchodzi na /login -> przekieruj na Dashboard
    if (pathname === LOGIN_ROUTE && session) {
      console.log("Redirecting to Dashboard");
      return NextResponse.redirect(new URL(ROOT_ROUTE, request.url));
    }
    console.log("Public Route");
    return NextResponse.next();
  }

  // 2. Protected Routes Logic
  if (!session) {
    const loginUrl = new URL(LOGIN_ROUTE, request.url);
    const search = request.nextUrl.search || "";
    const returnTo = `${pathname}${search}`;

    if (returnTo && returnTo !== LOGIN_ROUTE) {
      loginUrl.searchParams.set("returnTo", returnTo);
    }

    console.log("Redirecting to Login");

    return NextResponse.redirect(loginUrl);
  }

  console.log("Protected Route");
  return NextResponse.next();
}

// Config pozostaje bez zmian - to optymalizacja dla Next.js, żeby nie odpalać funkcji na assetach
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
