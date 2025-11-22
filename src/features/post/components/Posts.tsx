"use client";

import { Box } from "@mui/material";
import { useMemo } from "react";
import PostItem, { IDataPost } from "./PostItem";
import Banner from "./Banner";
import { INewFeed } from "@/types/models/post";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { BProgress } from "@bprogress/core";
import { ROUTER_MY_CORNER } from "@/types/models/path";

type IProps = {
  data: INewFeed[];
};

export default function Posts({ data }: IProps) {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const router = useRouter();

  const handleNavigateToAward = (awardId: string, userId: string) => {
    if (awardId) {
      if (userId === profile?.id) {
        BProgress.start();
        router.push(`${ROUTER_MY_CORNER}/${awardId}`);
      } else {
        BProgress.start();
        router.push(`/corner/${awardId}/${userId}`);
      }
    }
  };

  const dataPost = useMemo<IDataPost[]>(() => {
    return (data || []).map((it) => ({
      id: it.id,
      userId: it?.userId || "",
      sharingUrl: it?.sharingUrl || "",
      name: it?.displayName || "--",
      avatarUrl: it?.avatarUrl || "",
      description: it?.caption,
      thumbnail:
        it.media && it.media.length && it.media[0] && it.media[0].url ? it.media[0].url : it.awardImageUrl || "",
      images: it.media && it.media.length ? it.media.map((e) => e.url || "") : [],
      updatedAt: it.createdAt,
      award: {
        id: it.awardId,
        imageUrl: it.awardImageUrl || "",
        name: it.awardName,
      },
    }));
  }, [data]);

  return (
    <Box>
      {dataPost.map((post) => (
        <Box key={post.id}>
          <Banner
            imgAward={post?.award.imageUrl || ""}
            awardName={post?.award?.name || ""}
            awardId={post?.award.id || ""}
            onNavigate={() => handleNavigateToAward(post?.award.id || "", post?.userId || "")}
          />
          <PostItem data={post} isHtml isRedirect idAuth={profile?.id || ""} />
        </Box>
      ))}
    </Box>
  );
}
