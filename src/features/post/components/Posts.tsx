"use client";

import { styled } from "@mui/material/styles";
import bannerBg from "../../../../public/images/post-default.png";
import avatarDefault from "../../../../public/images/avatar-default.svg";
import Image from "next/image";
import { Box } from "@mui/material";
import PostItem from "./PostItem";

const mockDataPosts = [
  { id: "1", name: "Hải" },
  { id: "2", name: "Tuyên" },
  { id: "3", name: "Nam" },
];

export default function Posts() {
  return (
    <Box>
      {mockDataPosts.map((post) => (
        <PostItem data={post} key={post.id} />
      ))}
    </Box>
  );
}
