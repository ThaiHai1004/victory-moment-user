"use client";

import { styled } from "@mui/material/styles";
import bannerBg from "../../../../public/images/banner-bg.svg";

const Image = styled("div")(({ theme }) => ({
  width: "100%",
  height: "108px",
  margin: "24px 0px",
  backgroundSize: "contain",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${bannerBg.src})`,
  [theme.breakpoints.down("sm")]: {
    height: "60px",
  },
}));

export default function Banner() {
  return <Image></Image>;
}
