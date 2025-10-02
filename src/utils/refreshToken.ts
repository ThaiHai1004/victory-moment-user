"use server";

import { getTokenCookieOnServer, refreshAccessToken } from "@/app/actions";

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
  const token = await getTokenCookieOnServer();
  const isExpired = Date.now() > token?.expiry;
  if (isExpired) {
    const result = await refreshAccessToken(token?.refresh_token);
    if (!Boolean) {
      return { access_token: "", refresh_token: "", expires_in: "" };
    }
    return {
      access_token: result?.accessToken,
      refresh_token: result?.refreshToken,
      expires_in: result?.expiresIn,
    };
  }
  return token;
}
