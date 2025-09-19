import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { sub, access_token, text, url, title } = await req.json();

  if (!access_token) {
    return NextResponse.json({ error: "Missing access token" }, { status: 401 });
  }

  const authorUrn = `urn:li:person:${sub}`;

  const postRes = await fetch("https://api.linkedin.com/v2/ugcPosts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${access_token}`,
      "Content-Type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify({
      author: authorUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text: "Hello LinkedIn from Next.js 🚀",
          },
          shareMediaCategory: "ARTICLE",
          media: [
            {
              status: "READY",
              originalUrl: url || "https://example.com",
              title: { text: title || "My Article" },
            },
          ],
        },
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
    }),
  });

  const result = await postRes.json();
  return NextResponse.json(result);
}
