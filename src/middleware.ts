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

  const pathNameBefore = request.cookies.get(CookiesKey.PathName)?.value;
  // cookieStore.set(CookiesKey.PathName, pathname, {
  //   ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
  //     ? {
  //         httpOnly: true,
  //         sameSite: "lax",
  //       }
  //     : {}),
  //   expires: cookieExpires,
  // });

  const accessToken = request.cookies.get(CookiesKey.AccessToken);
  let isNewUser = accessToken?.value ? JSON.parse(accessToken?.value ?? "").isNewUser : "";
  let authMethod = accessToken?.value ? JSON.parse(accessToken?.value ?? "").authMethod : "";

  const user = JSON.parse(request.cookies.get(CookiesKey.AuthUser)?.value || "{}");
  const isAuthenticated = Boolean(user?.id);

  if (isAuthenticated && isNewUser && pathname !== "/create-new-user" && authMethod != "local") {
    return NextResponse.redirect(new URL(`/create-new-user`, request.url));
  }

  const isPublicRoute =
    PUBLIC_ROUTES.includes(pathname) || PUBLIC_START_ROUTES.some((route) => pathname.startsWith(route));
  const language = user?.settings?.language;

  if (isAuthenticated && !isNewUser && pathname === "/create-new-user") {
    return NextResponse.redirect(new URL(`/${language || "vi"}`, request.url));
  }
  
  if (isAuthenticated && (pathname === `${language}/login` || pathname === "/login")) {
    return NextResponse.redirect(new URL(`/${language}`, request.url));
  }

  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/login`, request.url));
  }

  const intlMiddleware = createMiddleware(createDynamicRouting(language || "vi"));

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
