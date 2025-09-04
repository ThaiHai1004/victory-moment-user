"use client";

import { Posts as PostType } from "@/data-access/generated/controller-types";
import { Box } from "@mui/material";
import { useMemo } from "react";
import PostItem, { IDataPost } from "./PostItem";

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
    }));
  }, [data]);

  return (
    <Box>
      {dataPost.map((post) => (
        <PostItem data={post} key={post.id} isHtml />
      ))}
    </Box>
  );
}
