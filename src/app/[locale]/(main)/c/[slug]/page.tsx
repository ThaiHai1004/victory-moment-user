import CornerDetail from "@/components/layout/CornerDetail";
import { Awards_Bool_Exp, GetAwardByPkQueryVariables } from "@/data-access/generated/controller-types";
import { capitalizeWords, convertHtmlToPlainText, textSliceLimit } from "@/utils/formatter";
import { getAwardByPkForSeo, parseAwardSlug } from "@/utils/publicApi";
import { getTokenInfo } from "@/utils/refreshToken";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const accessToken = await getTokenInfo();

  const createParseSlugVariables = {
    form: {
      slug: slug,
    },
  };

  const parseSlug = await parseAwardSlug(createParseSlugVariables, accessToken?.access_token);
  // const id = parseSlug?.awards?.[0]?.id;
  // const userId = parseSlug?.awards?.[0]?.receivers?.[0]?.receiverId;
  const id = parseSlug?.getAwardFromSlug?.awardId;
  const userId = parseSlug?.getAwardFromSlug?.receiverId;

  const createVariables = { id } as GetAwardByPkQueryVariables;
  const award = await getAwardByPkForSeo(createVariables, accessToken?.access_token);

  const baseUrl = process.env.NEXTAUTH_URL || "https://yourdomain.com";
  const imageUrl =
    award?.awards_by_pk?.posts?.[0]?.media?.[0]?.url || award?.awards_by_pk?.imageUrl || `${baseUrl}/default-image.jpg`;

  const absoluteImageUrl = imageUrl?.startsWith("http") ? imageUrl : `${baseUrl}${imageUrl}`;

  const data = {
    title: capitalizeWords(award?.awards_by_pk?.name || "Victory Moment"),
    description: textSliceLimit(convertHtmlToPlainText(award?.awards_by_pk?.posts?.[0]?.caption || ""), 500, false),
    // description: `${award?.awards_by_pk?.posts?.[0]?.user?.displayName} - Save and share your victory moments`,
    image: absoluteImageUrl,
  };

  return {
    title: data.title,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      url: `${baseUrl}/corner/${id}/${userId}`,
      siteName: "Your Site Name",
      type: "website",
      images: [
        {
          url: data.image,
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: [data.image],
    },
    other: {
      // Facebook App ID
      "fb:app_id": process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID || process.env.FACEBOOK_CLIENT_ID || "",
      // Open Graph tags
      "og:title": data.title,
      "og:description": data.description,
      "og:image": imageUrl,
      "og:image:url": imageUrl,
      "og:image:secure_url": imageUrl,
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:image:alt": data.title,
      "og:image:type": "image/jpeg",
      "og:url": `${baseUrl}/corner/${id}/${userId}`,
      "og:type": "article",
      "og:site_name": "Your Site Name",
      "og:locale": "en_US",
      // Twitter tags
      "twitter:card": "summary_large_image",
      "twitter:title": data.title,
      "twitter:description": data.description,
      "twitter:image": imageUrl,
      "twitter:image:alt": data.title,
      "twitter:url": `${baseUrl}/corner/${id}/${userId}`,

      canonical: `${baseUrl}/corner/${id}/${userId}`,
    },
  };
}

export default async function CornerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const accessToken = await getTokenInfo();

  const createParseSlugVariables = {
    form: {
      slug: slug,
    },
  };
  const parseSlug = await parseAwardSlug(createParseSlugVariables, accessToken?.access_token);
  // const id = parseSlug?.awards?.[0]?.id;
  // const userId = parseSlug?.awards?.[0]?.receivers?.[0]?.receiverId;
  const { awardId: id, receiverId: userId, awardDeleted, receiverDeleted } = parseSlug?.getAwardFromSlug || {};

  return (
    <CornerDetail
      id={id || ""}
      userId={userId || ""}
      awardDeleted={Boolean(awardDeleted)}
      receiverDeleted={Boolean(receiverDeleted)}
    />
  );
}
