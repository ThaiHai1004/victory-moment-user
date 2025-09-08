"use client";

import { Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";

const Container = styled(Skeleton)(({ theme }) => ({
  width: "100%",
  height: "125px",
  marginTop: "0px",
  borderRadius: "35px",
  [theme.breakpoints.down("sm")]: {
    height: "70px",
    marginTop: "5px",
  },
}));

export default function BannerLoading() {
  return <Container animation="wave" variant="text"></Container>;
}
