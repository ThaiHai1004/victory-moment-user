import createMiddleware from "next-intl/middleware";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createDynamicRouting } from "./i18n/routing";
import { ENV_PROD } from "./types/auth/auth";
import { cookieExpires, CookiesKey } from "./types/models";

const PUBLIC_ROUTES = ["/login"];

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

  let isNewUser = accessToken?.value ? JSON.parse(accessToken?.value ?? "").isNewUser : "";
  let authMethod = accessToken?.value ? JSON.parse(accessToken?.value ?? "").authMethod : "";
  console.log("🚀 ~ file: middleware.ts:26 ~ middleware ~ isNewUser:", isNewUser);
  console.log("🚀 ~ file: middleware.ts:26 ~ middleware ~ authMethod:", authMethod);
  if (isNewUser && authMethod) {
    const updatedToken = {
      ...JSON.parse(accessToken?.value ?? ""),
      isNewUser: false,
    };

    cookieStore.set({
      name: CookiesKey.AccessToken,
      value: JSON.stringify(updatedToken),
      httpOnly: true,
      secure: true,
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    });

    return NextResponse.redirect(new URL(`/create-new-user`, request.url));
  }
  // Check auth router
  const user = JSON.parse(request.cookies.get(CookiesKey.AuthUser)?.value || "{}");
  console.log("🚀 ~ file: middleware.ts:45 ~ middleware ~ user:", user);
  
  const isAuthenticated = Boolean(user?.id);

  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));
  const language = user?.settings?.language;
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
