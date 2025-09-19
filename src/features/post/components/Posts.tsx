"use client";

import { Box } from "@mui/material";
import { useMemo } from "react";
import PostItem, { IDataPost } from "./PostItem";
import Banner from "./Banner";
import { INewFeed } from "@/types/models/post";

type IProps = {
  data: INewFeed[];
};

export default function Posts({ data }: IProps) {
  const dataPost = useMemo<IDataPost[]>(() => {
    return (data || []).map((it) => ({
      id: it.id,
      userId: it?.userId || "",
      name: it?.displayName || "--",
      avatarUrl: it?.avatarUrl || "",
      description: it?.caption,
      thumbnail: it.media && it.media.length && it.media[0] && it.media[0].url ? it.media[0].url : "",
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
          <Banner imgAward={post?.award.imageUrl || ""} awardName={post?.award?.name || ""} />
          <PostItem data={post} isHtml />
        </Box>
      ))}
    </Box>
  );
}
