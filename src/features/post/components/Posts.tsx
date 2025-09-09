"use client";

import { Posts as PostType } from "@/data-access/generated/controller-types";
import { Box } from "@mui/material";
import { useMemo } from "react";
import PostItem, { IDataPost } from "./PostItem";
import Banner from "./Banner";

type IProps = {
  data: PostType[];
};

export default function Posts({ data }: IProps) {
  const dataPost = useMemo<IDataPost[]>(() => {
    return (data || []).map((it) => ({
      id: it.id,
      name: it.user?.displayName || `${it.user?.firstName ?? "-"} ${it.user?.lastName ?? "-"}`,
      avatarUrl: it.user?.avatarUrl || "",
      description: it.caption,
      thumbnail: it.media && it.media.length && it.media[0] && it.media[0].url ? it.media[0].url : "",
      updatedAt: it.updatedAt,
      award: it.award,
    }));
  }, [data]);

  return (
    <Box>
      {dataPost.map((post) => (
        <Box key={post.id}>
          <Banner imgAward={post?.award?.imageUrl || ""} awardName={post?.award?.name || ""} />
          <PostItem data={post} isHtml />
        </Box>
      ))}
    </Box>
  );
}
