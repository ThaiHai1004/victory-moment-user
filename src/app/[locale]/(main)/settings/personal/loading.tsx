"use client";
import { Box, Skeleton } from "@mui/material";

export default function Loading() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
      <Box sx={{ width: "100%", maxWidth: 600 }}>
        {/* Cover Image */}
        <Skeleton variant="rectangular" width="100%" height={180} sx={{ borderRadius: 2 }} />

        {/* Avatar */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: -6 }}>
          <Skeleton variant="circular" width={96} height={96} sx={{ border: "4px solid white" }} />
        </Box>

        {/* Upload button */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Skeleton variant="rectangular" width={160} height={32} sx={{ borderRadius: 2 }} />
        </Box>

        {/* Form fields */}
        <Box sx={{ mt: 3 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Box key={i} sx={{ mb: 2 }}>
              <Skeleton variant="text" width={120} height={22} />
              <Skeleton variant="rectangular" width="100%" height={44} sx={{ borderRadius: 1, mt: 1 }} />
            </Box>
          ))}
        </Box>

        {/* Save button */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Skeleton variant="rectangular" width={120} height={44} sx={{ borderRadius: 2 }} />
        </Box>
      </Box>
    </Box>
  );
}
