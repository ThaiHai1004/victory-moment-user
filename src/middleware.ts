import createMiddleware from "next-intl/middleware";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createDynamicRouting } from "./i18n/routing";
import { ENV_PROD } from "./types/auth/auth";
import { cookieExpires, CookiesKey } from "./types/models";

// const DEFAULT_LOCALE = routing.defaultLocale;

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

  // Set Auth User
  const accessToken = request.cookies.get(CookiesKey.AccessToken);
  // console.log('pathNameBefore =====>', pathNameBefore);

  let profile;
  // if (accessToken && pathNameBefore === pathname) {
  //   console.log("call fetchMe with accessToken ==============>");
  //   const accessTokenData = accessToken?.value ? JSON.parse(accessToken?.value ?? "").access_token : "";
  //   let data = await fetchMe(accessTokenData);

  //   // Logic refresh token
  //   if (typeof data === "number" && data === StatusApiCode.Unauthorized) {
  //     const dataRefresh = await fetchRefreshToken(accessTokenData);
  //     if (dataRefresh?.accessToken) {
  //       cookieStore.set(
  //         CookiesKey.AccessToken,
  //         JSON.stringify({
  //           access_token: dataRefresh.accessToken,
  //           refresh_token: dataRefresh.refreshToken,
  //           expires_in: dataRefresh.expiresIn,
  //         }),
  //         {
  //           ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
  //             ? {
  //                 httpOnly: true,
  //                 sameSite: "lax",
  //               }
  //             : {}),
  //           expires: cookieExpires,
  //         },
  //       );
  //       data = await fetchMe(dataRefresh.accessToken);
  //     }
  //   }

  //   if (typeof data !== "number" && !data?.user_profile) {
  //     const response = NextResponse.redirect(new URL(`/login`, request.url));
  //     cookieStore.delete(CookiesKey.AccessToken);
  //     cookieStore.delete(CookiesKey.AuthUser);
  //     cookieStore.delete(CookiesKey.PathName);
  //     return response;
  //   }

  //   profile = typeof data !== "number" ? data.user_profile[0] : {};

  //   if (profile?.status !== ACTIVE_STATUS) {
  //     return NextResponse.redirect(new URL(`/login`, request.url));
  //   }

  //   cookieStore.set(CookiesKey.AuthUser, JSON.stringify(profile), {
  //     ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
  //       ? {
  //           httpOnly: true,
  //           sameSite: "lax",
  //         }
  //       : {}),
  //     expires: cookieExpires,
  //   });
  // }

  // Check auth router
  const user = JSON.parse(request.cookies.get(CookiesKey.AuthUser)?.value || "{}");
  const isAuthenticated = Boolean(user?.id);

  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));
  const language = user?.settings?.language;
  console.log(language);
  if (isAuthenticated && (pathname === `${language}/login` || pathname === "/login")) {
    console.log("redirect to home page");
    return NextResponse.redirect(new URL(`/${language}`, request.url));
  }

  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/login`, request.url));
  }
  console.log("user ==========>", user);

  // const intlMiddleware = createMiddleware(createDynamicRouting(!isAuthenticated ? localeCookie : locale));
  const intlMiddleware = createMiddleware(createDynamicRouting(language || "vi"));

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
