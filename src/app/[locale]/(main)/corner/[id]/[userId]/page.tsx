import CornerDetail from "@/components/layout/CornerDetail";
import { GetAwardByPkQueryVariables } from "@/data-access/generated/controller-types";
import { getAwardByPkForSeo } from "@/utils/publicApi";
import { getTokenInfo } from "@/utils/refreshToken";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string; userId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, userId } = await params;

  const accessToken = await getTokenInfo();

  const createVariables = {
    id,
  } as GetAwardByPkQueryVariables;
  const award = await getAwardByPkForSeo(createVariables, accessToken.access_token);

  const data = {
    title: award?.awards_by_pk?.name || "",
    description: `${award?.awards_by_pk?.posts?.[0]?.user?.displayName} - Save and share your victory moments`,
    image: award?.awards_by_pk?.posts?.[0]?.media?.[0]?.url || award?.awards_by_pk?.imageUrl || "",
  };

  console.log("`${process.env.NEXTAUTH_URL}/${id}/${userId}`", `${process.env.NEXTAUTH_URL}/${id}/${userId}`);

  return {
    title: data.title ?? "Victory Moment",
    description: data.description ?? "Save and share your victory moments",
    openGraph: {
      title: data.title,
      description: data.description,
      url: `${process.env.NEXTAUTH_URL}/${id}/${userId}`,
      images: [{ url: data.image, width: 1200, height: 630, alt: "Victory Moment Preview" }],
    },
  };
}

export default async function CornerDetailPage({ params }: { params: Promise<{ id: string; userId: string }> }) {
  const { id, userId } = await params;

  return <CornerDetail id={id} userId={userId} />;
}
