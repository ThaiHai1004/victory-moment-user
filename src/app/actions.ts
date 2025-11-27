"use server";

import { END_POINT_REFRESH_TOKEN } from "@/types/auth/api";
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
    console.log("start set cookie ====>");
    cookie.set({
      name: CookiesKey.AccessToken,
      value: JSON.stringify({
        access_token: data.accessToken || data.access_token,
        refresh_token: data.refreshToken || data.refresh_token,
        expires_in: data.expiresIn,
        isNewUser: data.isNewUser,
        authMethod: data.authMethod,
        expiry: new Date().getTime() + (data.expiresIn ?? 60) * 1000,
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
  console.log("accessToken ======ádhaskjhdjaks>", accessToken);
  return accessToken ? JSON.parse(accessToken) : null;
}

export async function getProfileCookieOnServer() {
  const cookieStore = await cookies();
  const profile = cookieStore.get(CookiesKey.AuthUser)?.value || "";
  return profile ? JSON.parse(profile) : null;
}

export async function refreshTokenAction(refreshToken: string) {
  try {
    const response = await fetch(END_POINT_REFRESH_TOKEN, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken: refreshToken }),
    });

    if (!response.ok) {
      throw new Error("Failed to refresh token");
    }

    const res = await response.json();

    const cookieStore = await cookies();
    cookieStore.set({
      name: CookiesKey.AccessToken,
      value: JSON.stringify({
        access_token: res.accessToken,
        refresh_token: res.refreshToken,
        expires_in: res.expiresIn,
        isNewUser: res.isNewUser,
        authMethod: res.authMethod,
        expiry: Date.now() + (res.expiresIn ?? 60) * 1000,
      }),
      httpOnly: true,
      secure: true,
      path: "/",
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    });

    return {
      success: true,
      accessToken: res.accessToken,
      data: res,
    };
  } catch (error) {
    console.error("Refresh token failed:", error);
    await deleteProfileCookie();
    return {
      success: false,
      error: "Token refresh failed",
    };
  }
}

export async function refreshAccessToken(refreshToken: string) {
  const data = await fetch(END_POINT_REFRESH_TOKEN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken: refreshToken }),
  });

  if (!data.ok) {
    console.log("Failed to refresh token");
    return null;
  }
  const res = await data.json();

  return res;
}

export async function setLocaleCookieOnServer(locale: string) {
  try {
    const cookie = await cookies();
    cookie.set({
      name: "locale",
      value: locale,
      httpOnly: true,
      secure: true,
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    });
    return { success: true };
  } catch (err) {
    console.log("err setLocaleCookieOnServer ========>", err);
    return { success: false, error: err };
  }
}
