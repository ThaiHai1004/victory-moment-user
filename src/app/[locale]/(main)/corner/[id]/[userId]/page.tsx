import CornerDetail from "@/components/layout/CornerDetail";
import { GetAwardByPkQueryVariables } from "@/data-access/generated/controller-types";
import { capitalizeWords } from "@/utils/formatter";
import { getAwardByPkForSeo } from "@/utils/publicApi";
import { getTokenInfo } from "@/utils/refreshToken";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string; userId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, userId } = await params;
  const accessToken = await getTokenInfo();

  const createVariables = { id } as GetAwardByPkQueryVariables;
  const award = await getAwardByPkForSeo(createVariables, accessToken?.access_token);

  const baseUrl = process.env.NEXTAUTH_URL || "https://yourdomain.com";
  const imageUrl =
    award?.awards_by_pk?.posts?.[0]?.media?.[0]?.url || award?.awards_by_pk?.imageUrl || `${baseUrl}/default-image.jpg`;

  const absoluteImageUrl = imageUrl?.startsWith("http") ? imageUrl : `${baseUrl}${imageUrl}`;

  const data = {
    title: capitalizeWords(award?.awards_by_pk?.name || "Victory Moment"),
    description: `${award?.awards_by_pk?.posts?.[0]?.user?.displayName} - Save and share your victory moments`,
    image: absoluteImageUrl,
  };

  return {
    title: data.title,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      url: `${baseUrl}/${id}/${userId}`,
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
      "og:image": data.image,
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:image:type": "image/jpeg", // hoặc image/png
    },
  };
}

export default async function CornerDetailPage({ params }: { params: Promise<{ id: string; userId: string }> }) {
  const { id, userId } = await params;

  return <CornerDetail id={id} userId={userId} />;
}
