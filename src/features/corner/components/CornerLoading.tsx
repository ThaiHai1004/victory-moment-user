"use client";

import { Box, Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";

const CornerContainer = styled(Box)(({ theme }) => ({
  width: "55%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 24px",
  },
}));

export default function CornerLoading() {
  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      <CornerContainer>
        {/* Header skeleton */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: { sm: 0, xs: 1 },
            mb: { xs: 2 },
            backgroundColor: "#fff",
          }}
        >
          {/* Title skeleton */}
          <Skeleton variant="text" width={250} height={80} sx={{ mr: 3, fontSize: "40px" }} />
          {/* Image skeleton */}
          {/* <Skeleton variant="circular" width={80} height={80} sx={{ borderRadius: "50%" }} /> */}
        </Box>

        {/* Grid skeleton */}
        <Skeleton variant="rectangular" width="100%" height={100} sx={{ borderRadius: 1, mt: 1 }} />
      </CornerContainer>
    </Box>
  );
}
