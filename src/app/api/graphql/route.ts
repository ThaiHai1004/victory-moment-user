import { setCookieTokenOnServer } from "@/app/actions";
import { END_POINT_REFRESH_TOKEN } from "@/types/auth/api";
import { CookiesKey } from "@/types/models";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

function isAuthError(errors?: { message?: string }[]) {
  if (!errors?.length) return false;

  return errors.some(
    (e) =>
      e.message?.includes("not found in type: 'query_root'") ||
      e.message?.includes("Authentication hook unauthorized this request") ||
      e.message?.includes("Invalid response from authorization hook"),
  );
}

function isTokenExpiringSoon(expiry?: number) {
  if (!expiry) return true;
  return expiry - Date.now() < 60 * 1000;
}

async function refreshAccessToken(refreshToken: string) {
  const res = await fetch(END_POINT_REFRESH_TOKEN!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      platform: "web",
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) return null;
  return res.json();
}

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(CookiesKey.AccessToken)?.value;

  let tokenData: any = null;
  if (rawToken) {
    try {
      tokenData = JSON.parse(rawToken);
    } catch {}
  }

  const body = await req.json();

  const callGraphQL = async (accessToken?: string) => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      platform: "web",
    };

    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    return res.json();
  };

  let result = await callGraphQL(tokenData?.access_token);

  if (!tokenData) {
    return NextResponse.json(result);
  }

  const needRefresh = isAuthError(result?.errors) || isTokenExpiringSoon(tokenData.expiry);

  if (needRefresh && tokenData.refresh_token) {
    const refreshed = await refreshAccessToken(tokenData.refresh_token);

    if (!refreshed?.accessToken && !refreshed?.access_token) {
      return NextResponse.json({ errors: [{ message: "Session expired" }] }, { status: 401 });
    }

    await setCookieTokenOnServer(refreshed);

    result = await callGraphQL(refreshed.accessToken || refreshed.access_token);
  }

  return NextResponse.json(result);
}
