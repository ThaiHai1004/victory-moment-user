"use server";

import { getTokenCookieOnServer } from "@/app/actions";

export async function getValidAccessToken() {
  const accessToken = await getTokenCookieOnServer();

  console.log("accessToken =====>", accessToken);
  if (!accessToken) return null;

  let token;
  try {
    token = accessToken;
  } catch {
    return null;
  }

  console.log("token ======>", token);

  if (Date.now() > token.expiry) {
    console.log("Token expired, need refresh");
    return null;
  }

  return token.access_token;
}

export async function getTokenInfo() {
  const accessToken = await getTokenCookieOnServer();

  if (!accessToken) {
    return { token: null, isExpired: false, needRefresh: true };
  }

  let token;
  try {
    token = accessToken;
  } catch {
    return { token: null, isExpired: false, needRefresh: true };
  }

  const isExpired = Date.now() > token.expiry;

  return {
    token: isExpired ? null : token.access_token,
    refreshToken: token.refresh_token,
    isExpired,
    needRefresh: isExpired,
    tokenData: token,
  };
}
