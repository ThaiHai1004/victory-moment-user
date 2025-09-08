import HomeLayout from "@/features/post/components/HomeLayout";
import { getPostPagination } from "@/utils/publicApi";
import { CookiesKey } from "@/types/models";
import { cookies } from "next/headers";
import { GetPostPaginationQueryVariables, Posts } from "@/data-access/generated/controller-types";

export const metadata = {
  title: "Victory Moment",
};

export default async function HomePage() {
  let loading = true;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(CookiesKey.AccessToken)?.value;
  const token = JSON.parse(accessToken || "{}");
  let posts = null;
  const createVariables = {
    where: {},
    order_by: {
      updatedAt: "desc",
    },
  } as GetPostPaginationQueryVariables;
  if (token.access_token) {
    posts = await getPostPagination(createVariables, token.access_token);
  }

  return <HomeLayout data={posts?.posts as Posts[]}></HomeLayout>;
}
