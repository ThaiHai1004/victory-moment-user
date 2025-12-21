"use client";

import { RootState } from "@/store/store";
import { ROUTER_MY_CORNER } from "@/types/models/path";
import { INewFeed } from "@/types/models/post";
import { BProgress } from "@bprogress/core";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import Banner from "./Banner";
import PostItem, { IDataPost } from "./PostItem";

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
      tagAwards: it.award.awardTags || [],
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
