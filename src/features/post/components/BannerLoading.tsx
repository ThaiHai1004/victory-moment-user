"use client";

import { Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";

const Container = styled(Skeleton)(({ theme }) => ({
  width: "100%",
  height: "48px",
  borderRadius: "16px",
  [theme.breakpoints.down("sm")]: {
    height: "45px",
  },
}));

export default function BannerLoading() {
  return <Container variant="rectangular"></Container>;
}
