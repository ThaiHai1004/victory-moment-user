import { getTokenInfo } from "@/utils/refreshToken";

export async function GET() {
  const token = await getTokenInfo();
  return Response.json({ token });
}
