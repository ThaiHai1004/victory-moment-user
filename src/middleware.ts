import createMiddleware from "next-intl/middleware";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createDynamicRouting } from "./i18n/routing";
import { ENV_PROD } from "./types/auth/auth";
import { cookieExpires, CookiesKey } from "./types/models";

const PUBLIC_ROUTES = ["/login", "/"];

export default async function middleware(request: NextRequest) {
  const cookieStore = await cookies();

  const { pathname } = request.nextUrl;

  const pathNameBefore = request.cookies.get(CookiesKey.PathName)?.value;
  cookieStore.set(CookiesKey.PathName, pathname, {
    ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
      ? {
          httpOnly: true,
          sameSite: "lax",
        }
      : {}),
    expires: cookieExpires,
  });

  const accessToken = request.cookies.get(CookiesKey.AccessToken);

  const user = JSON.parse(request.cookies.get(CookiesKey.AuthUser)?.value || "{}");
  const isAuthenticated = Boolean(user?.id);

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname) || pathname.startsWith("/corner/");
  const language = user?.settings?.language;
  if (isAuthenticated && (pathname === `${language}/login` || pathname === "/login")) {
    return NextResponse.redirect(new URL(`/${language}`, request.url));
  }

  console.log("isAuthenticated =====>", isAuthenticated);

  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/login`, request.url));
  }

  const intlMiddleware = createMiddleware(createDynamicRouting(language || "vi"));

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
