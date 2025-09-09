import { GetPostPaginationQueryVariables, Posts } from "@/data-access/generated/controller-types";
import HomeLayout from "@/features/post/components/HomeLayout";
import { getPostPagination } from "@/utils/publicApi";
import { getTokenInfo } from "@/utils/refreshToken";

export const metadata = {
  title: "Victory Moment",
};

export default async function HomePage() {
  const tokenInfo = await getTokenInfo();
  console.log("tokenInfo ======>", tokenInfo);
  let posts = null;
  const createVariables = {
    where: {},
    order_by: {
      updatedAt: "desc",
    },
  } as GetPostPaginationQueryVariables;

  if (tokenInfo?.access_token) {
    try {
      posts = await getPostPagination(createVariables, tokenInfo.access_token);
      // await setCookieTokenOnServer(tokenInfo);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    }
  }

  return posts && <HomeLayout data={posts?.posts as Posts[]} />;
}
