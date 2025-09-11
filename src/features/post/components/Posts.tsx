"use client";

import { Box } from "@mui/material";
import { useMemo } from "react";
import PostItem, { IDataPost } from "./PostItem";
import Banner from "./Banner";
import { INewFeed } from "@/types/models/post";

type IProps = {
  data: INewFeed[];
  loading: boolean;
};

export default function Posts({ data, loading }: IProps) {
  const dataPost = useMemo<IDataPost[]>(() => {
    return (data || []).map((it) => ({
      id: it.id,
      name: it?.displayName || "--",
      avatarUrl: it?.avatarUrl || "",
      description: it?.caption,
      thumbnail: it.media && it.media.length && it.media[0] && it.media[0].url ? it.media[0].url : "",
      updatedAt: it.createdAt,
      award: {
        imageUrl: "",
        name: it.awardName,
      },
    }));
  }, [data]);
  console.log("loading", loading);

  return (
    <Box>
      {dataPost.map((post) => {
        return loading ? (
          <Box key={post.id}>
            <Box sx={{ height: 40, width: 200, backgroundColor: "red" }}>loading</Box>
          </Box>
        ) : (
          <Box key={post.id}>
            <Banner imgAward={post?.award.imageUrl || ""} awardName={post?.award?.name || ""} />
            <PostItem data={post} isHtml />
          </Box>
        );
      })}
    </Box>
  );
}
