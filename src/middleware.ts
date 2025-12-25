import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { createDynamicRouting } from "./i18n/routing";
import { CookiesKey } from "./types/models";

const PUBLIC_ROUTES = ["/login", "/"];
const PUBLIC_START_ROUTES = ["/corner/", "/c/", "/award/"];

export default async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const callbackUrl = searchParams.get("callbackUrl");

  const accessToken = request.cookies.get(CookiesKey.AccessToken);
  const accessTokenData = accessToken?.value ? JSON.parse(accessToken.value) : null;
  const isNewUser = accessTokenData?.isNewUser || false;
  const hasAccessToken = Boolean(accessTokenData?.access_token);

  const user = JSON.parse(request.cookies.get(CookiesKey.AuthUser)?.value || "{}");
  const language = user?.settings?.language || "vi";

  if (!hasAccessToken && pathname === "/create-new-user") {
    const loginUrl = new URL(`/login`, request.url);
    loginUrl.searchParams.set("callbackUrl", "/create-new-user");
    return NextResponse.redirect(loginUrl);
  }

  if (isNewUser && pathname !== "/create-new-user") {
    const createUserUrl = new URL(`/create-new-user`, request.url);
    if (callbackUrl) {
      createUserUrl.searchParams.set("callbackUrl", callbackUrl);
    } else if (pathname !== "/login" && pathname !== "/") {
      createUserUrl.searchParams.set("callbackUrl", pathname);
    }
    return NextResponse.redirect(createUserUrl);
  }

  if (hasAccessToken && !isNewUser && pathname === "/create-new-user") {
    const redirectUrl = callbackUrl ? new URL(callbackUrl, request.url) : new URL(`/${language}`, request.url);
    return NextResponse.redirect(redirectUrl);
  }

  if (hasAccessToken && (pathname === `/${language}/login` || pathname === "/login")) {
    return NextResponse.redirect(new URL(`/${language}`, request.url));
  }

  const isPublicRoute =
    PUBLIC_ROUTES.some((route) => pathname === route || pathname.startsWith(route)) ||
    PUBLIC_START_ROUTES.some((route) => pathname.startsWith(route));

  if (!hasAccessToken && !isPublicRoute) {
    const loginUrl = new URL(`/login`, request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const intlMiddleware = createMiddleware(createDynamicRouting(language));
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
