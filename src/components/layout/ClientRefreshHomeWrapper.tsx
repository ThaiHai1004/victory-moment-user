"use client";

import { refreshTokenAction } from "@/app/actions";
import { GetPostPaginationQueryVariables, Posts } from "@/data-access/generated/controller-types";
import HomeLayout from "@/features/post/components/HomeLayout";
import { getPostPagination } from "@/utils/publicApi";
import { BProgress } from "@bprogress/core";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ClientRefreshWrapperProps {
  refreshToken: string;
  createVariables: GetPostPaginationQueryVariables;
}

export default function ClientRefreshHomeWrapper({ refreshToken, createVariables }: ClientRefreshWrapperProps) {
  const [posts, setPosts] = useState<Posts[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function refreshAndFetch() {
      try {
        setLoading(true);
        console.log("Refreshing token...");

        const refreshResult = await refreshTokenAction(refreshToken);

        if (!refreshResult.success) {
          throw new Error(refreshResult.error || "Token refresh failed");
        }

        console.log("Token refreshed successfully");

        const postsData = await getPostPagination(createVariables, refreshResult.accessToken);
        setPosts(postsData?.posts as Posts[]);

        router.refresh();
      } catch (err) {
        console.error("Error in refresh and fetch:", err);
        setError(err instanceof Error ? err.message : "An error occurred");
        BProgress.start();
        router.push("/login");
      } finally {
        setLoading(false);
      }
    }

    refreshAndFetch();
  }, [refreshToken, createVariables, router]);

  if (!posts) {
    return <></>;
  }

  return <HomeLayout />;
}
