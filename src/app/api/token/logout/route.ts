import { CookiesKey } from "@/types/models";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();

  cookieStore.delete(CookiesKey.AccessToken);
  cookieStore.delete(CookiesKey.AuthUser);

  return NextResponse.json({ success: true });
}
