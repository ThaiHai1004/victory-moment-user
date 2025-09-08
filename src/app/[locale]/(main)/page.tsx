import ClientRefreshHomeWrapper from "@/components/layout/ClientRefreshHomeWrapper";
import { GetPostPaginationQueryVariables, Posts } from "@/data-access/generated/controller-types";
import HomeLayout from "@/features/post/components/HomeLayout";
import { getPostPagination } from "@/utils/publicApi";
import { getTokenInfo } from "@/utils/refreshToken";

export const metadata = {
  title: "Victory Moment",
};

export default async function HomePage() {
  const tokenInfo = await getTokenInfo();

  let posts = null;
  const createVariables = {
    where: {},
    order_by: {
      updatedAt: "desc",
    },
  } as GetPostPaginationQueryVariables;

  if (tokenInfo.token) {
    try {
      posts = await getPostPagination(createVariables, tokenInfo.token);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    }
  }

  if (tokenInfo.needRefresh && tokenInfo.refreshToken) {
    return <ClientRefreshHomeWrapper refreshToken={tokenInfo.refreshToken} createVariables={createVariables} />;
  }

  return posts && tokenInfo.token && <HomeLayout data={posts?.posts as Posts[]} />;
}
