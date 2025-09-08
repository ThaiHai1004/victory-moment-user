"use server";

import { cookieExpires, CookiesKey } from "@/types/models";
import { cookies } from "next/headers";

export async function setProfileCookieOnServer(payload: any) {
  try {
    const cookie = await cookies();
    // cookie.set(CookiesKey.AuthUser, JSON.stringify(payload), {
    //   ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
    //     ? {
    //         httpOnly: true,
    //       }
    //     : {}),
    //   expires: cookieExpires,
    // });
    cookie.set({
      name: CookiesKey.AuthUser,
      value: JSON.stringify(payload),
      httpOnly: true,
      expires: cookieExpires,
      secure: true,
    });
    return { success: true };
  } catch (err) {
    console.log("err =========>", err);
  }
}

export async function deleteProfileCookie() {
  const cookie = await cookies();
  cookie.delete(CookiesKey.AuthUser);
  cookie.delete(CookiesKey.AccessToken);
  return { success: true };
}

export async function setCookieTokenOnServer(data: any) {
  try {
    const cookie = await cookies();
    // cookie.set(
    //   CookiesKey.AccessToken,
    //   JSON.stringify({
    //     access_token: data.accessToken,
    //     refresh_token: data.refreshToken,
    //     expires_in: data.expiresIn,
    //   }),
    //   {
    //     ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
    //       ? {
    //           httpOnly: true,
    //         }
    //       : {}),
    //     expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    //   },
    // );
    console.log("start set cookie ====>");
    cookie.set({
      name: CookiesKey.AccessToken,
      value: JSON.stringify({
        access_token: data.accessToken,
        refresh_token: data.refreshToken,
        expires_in: data.expiresIn,
        isNewUser: data.isNewUser,
        authMethod: data.authMethod,
      }),
      httpOnly: true,
      secure: true,
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    });
    console.log("end set cookie ====>");
    return { success: true };
  } catch (err) {
    console.log("err setCookieTokenOnServer ========>", err);
  }
}


export async function getTokenCookieOnServer() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(CookiesKey.AccessToken)?.value || "";
  return accessToken ? JSON.parse(accessToken) : null;
}

export async function getProfileCookieOnServer() {
  const cookieStore = await cookies();
  const profile = cookieStore.get(CookiesKey.AuthUser)?.value || "";
  return profile ? JSON.parse(profile) : null;
}