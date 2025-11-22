import { getTokenCookieOnServer } from "@/app/actions";

export async function GET() {
  const token = await getTokenCookieOnServer();
  return Response.json({ token });
}
