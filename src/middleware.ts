import createMiddleware from 'next-intl/middleware';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { createDynamicRouting } from './i18n/routing';
import { ACTIVE_STATUS, ENV_PROD } from './types/auth/auth';
import { cookieExpires, CookiesKey } from './types/models';
import { fetchMe } from './utils/authApi';

// const DEFAULT_LOCALE = routing.defaultLocale;

const PUBLIC_ROUTES = ['/login'];

export default async function middleware(request: NextRequest) {
  const cookieStore = await cookies();
  const allCookies = request.cookies.getAll();
  console.log('env =====>', process.env.NEXT_PUBLIC_BASE_URL);
  console.log('request =====>', request);
  console.log('request.nextUrl =====>', request.nextUrl);

  const { pathname } = request.nextUrl;
  console.log('allCookies =====>', allCookies);

  console.log('request.cookie =====>', request.cookies);

  const pathNameBefore = request.cookies.get(CookiesKey.PathName)?.value;
  // cookieStore.set(CookiesKey.PathName, pathname, {
  //   ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
  //     ? {
  //         httpOnly: true,
  //         sameSite: 'lax',
  //       }
  //     : {}),
  //   expires: cookieExpires,
  // });

  // Set Auth User
  const accessToken = request.cookies.get(CookiesKey.AccessToken);
  console.log('accessToken =====>', accessToken);
  // console.log('pathNameBefore =====>', pathNameBefore);
  console.log('pathname =====>', pathname);

  let profile;
  if (accessToken && pathNameBefore === pathname) {
    console.log('refetch =====>');
    // const accessTokenData = accessToken?.value ? JSON.parse(accessToken?.value ?? '').access_token : '';
    // const refreshTokenData = accessToken?.value ? JSON.parse(accessToken?.value ?? '').refresh_token : '';
    const accessTokenData = '';
    const refreshTokenData = '';
    let data = await fetchMe(accessTokenData);
    // Logic refresh token
    // if (typeof data === 'number' && data === StatusApiCode.Unauthorized) {
    //   const dataRefresh = await fetchRefreshToken(refreshTokenData);
    //   if (dataRefresh?.accessToken) {
    //     cookieStore.set(
    //       CookiesKey.AccessToken,
    //       JSON.stringify({
    //         access_token: dataRefresh.accessToken,
    //         refresh_token: dataRefresh.refreshToken,
    //         expires_in: dataRefresh.expiresIn,
    //       }),
    //       {
    //         ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
    //           ? {
    //               httpOnly: true,
    //               sameSite: 'lax',
    //             }
    //           : {}),
    //         expires: cookieExpires,
    //       },
    //     );
    //     data = await fetchMe(dataRefresh.accessToken);
    //   }
    // }

    if (typeof data !== 'number' && !data?.user_profile) {
      const response = NextResponse.redirect(new URL(`/login`, request.url));
      cookieStore.delete(CookiesKey.AccessToken);
      cookieStore.delete(CookiesKey.AuthUser);
      cookieStore.delete(CookiesKey.PathName);
      return response;
    }

    profile = typeof data !== 'number' ? data.user_profile[0] : {};

    if (profile?.status !== ACTIVE_STATUS) {
      return NextResponse.redirect(new URL(`/login`, request.url));
    }

    cookieStore.set(CookiesKey.AuthUser, JSON.stringify(profile), {
      ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
        ? {
            httpOnly: true,
            sameSite: 'lax',
          }
        : {}),
      expires: cookieExpires,
    });
  }

  // Check auth router
  const user = request.cookies.get(CookiesKey.AuthUser);
  const isAuthenticated = Boolean(user) && Boolean(user?.value);
  console.log('isAuthenticated =====>', isAuthenticated);

  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));
  console.log('user profile =====>', profile);

  const locale = profile?.settings.language || 'en';

  console.log('user locale =====>', user);

  if (isAuthenticated && (pathname === `${locale}/login` || pathname === '/login')) {
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/login`, request.url));
  }

  const language = JSON.parse(user?.value || '{}')?.settings?.language;
  console.log(language);
  // const intlMiddleware = createMiddleware(createDynamicRouting(!isAuthenticated ? localeCookie : locale));
  const intlMiddleware = createMiddleware(createDynamicRouting(language || 'en'));

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};
