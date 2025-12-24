import createMiddleware from "next-intl/middleware";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createDynamicRouting } from "./i18n/routing";
import { CookiesKey } from "./types/models";

const PUBLIC_ROUTES = ["/login", "/"];
const PUBLIC_START_ROUTES = ["/corner/", "/c/", "/award/"];

export default async function middleware(request: NextRequest) {
  const cookieStore = await cookies();

  const { pathname } = request.nextUrl;
  // const isValid = AllPathStart.some((e) => pathname.startsWith(e)) || AllPath.includes(pathname);
  // console.log("isValid:", isValid);
  // if (!isValid) {
  //   return NextResponse.redirect(new URL("/", request.url));
  // }

  const accessToken = request.cookies.get(CookiesKey.AccessToken);
  let isNewUser = accessToken?.value ? JSON.parse(accessToken?.value ?? "").isNewUser : "";

  const user = JSON.parse(request.cookies.get(CookiesKey.AuthUser)?.value || "{}");
  const isAuthenticated = Boolean(user?.id);
  const isAccessToken = Boolean(accessToken?.value ? JSON.parse(accessToken?.value ?? "").access_token : "");
  if (!isAccessToken && pathname === "/create-new-user") {
    return NextResponse.redirect(new URL(`/login`, request.url));
  }

  if (isNewUser && pathname === "/login") {
    return NextResponse.redirect(new URL(`/create-new-user`, request.url));
  }
  if (isAccessToken && !isNewUser && pathname === "/create-new-user") {
    return NextResponse.redirect(new URL(`/`, request.url));
  }

  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));
  const language = user?.settings?.language || "vi";

  if (isAccessToken && (pathname === `${language}/login` || pathname === "/login")) {
    return NextResponse.redirect(new URL(`/${language}`, request.url));
  }

  if (!isAccessToken && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/login`, request.url));
  }

  const intlMiddleware = createMiddleware(createDynamicRouting(language || "vi"));

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
