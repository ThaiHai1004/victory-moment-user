"use client";

import { Box, Skeleton } from "@mui/material";

export default function Loading() {
  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <Box sx={{ width: "100%", maxWidth: 500, p: 2 }}>
        {/* Title */}
        <Skeleton variant="text" width={160} height={36} sx={{ mb: 1 }} />
        <Skeleton variant="rectangular" width="100%" height={1} sx={{ mb: 2 }} />

        {/* Accordion 1 */}
        <Box sx={{ mb: 2 }}>
          <Skeleton variant="text" width={200} height={28} sx={{ mb: 1 }} />
          <Skeleton variant="rectangular" width="100%" height={80} sx={{ borderRadius: 1 }} />
        </Box>

        {/* Accordion 2 */}
        <Box>
          <Skeleton variant="text" width={200} height={28} sx={{ mb: 1 }} />
          <Skeleton variant="rectangular" width="100%" height={80} sx={{ borderRadius: 1 }} />
        </Box>
      </Box>
    </Box>
  );
}
