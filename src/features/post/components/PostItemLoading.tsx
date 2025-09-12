"use client";

import ShareIcon from "@mui/icons-material/Share";
import { Box, Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";

const PostContainerLoading = styled("div")(() => ({
  width: "100%",
  marginTop: "12px",
  marginBottom: "12px",
  paddingBottom: "12px",
  borderBottom: "1px solid #F4F5F6",
}));

const PostHeaderLoading = styled("div")(() => ({
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
}));

const PostBodyLoading = styled("div")(() => ({
  width: "100%",
  marginTop: "16px",
  marginBottom: "24px",
}));

export default function PostItemLoading() {
  return (
    <PostContainerLoading>
      <PostHeaderLoading>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Skeleton variant="circular" width={48} height={48} />
          <Box sx={{ ml: 1 }}>
            <Skeleton variant="text" width={120} height={20} />
            <Skeleton variant="text" width={80} height={16} />
          </Box>
        </Box>
        <ShareIcon sx={{ fontSize: 18, opacity: 0.3 }} />
      </PostHeaderLoading>

      <PostBodyLoading>
        <Skeleton variant="rectangular" sx={{ width: "100%", height: "150px", borderRadius: "12px" }} />

        <Box sx={{ mt: 2 }}>
          <Skeleton variant="text" width="90%" height={20} />
          <Skeleton variant="text" width="80%" height={20} />
          <Skeleton variant="text" width="60%" height={20} />
        </Box>
      </PostBodyLoading>
    </PostContainerLoading>
  );
}
