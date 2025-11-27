"use server";

import { getTokenCookieOnServer, refreshAccessToken, setCookieTokenOnServer } from "@/app/actions";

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
    console.log("refresh token result =====>", result);
    if (!Boolean(result)) {
      return { access_token: "", refresh_token: "", expires_in: "" };
    }
    await setCookieTokenOnServer({
      ...token,
      accessToken: result?.accessToken,
      refreshToken: result?.refreshToken,
      expiresIn: result?.expiresIn,
    });
    return {
      access_token: result?.accessToken,
      refresh_token: result?.refreshToken,
      expires_in: result?.expiresIn,
    };
  }
  return token;
}
