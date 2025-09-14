"use client";

import { textSliceLimit, capitalizeWords } from '@/utils/formatter';
import { EmojiEvents as TrophyIcon } from "@mui/icons-material";
import { Box, styled, Theme, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import bannerBg from "../../../../public/images/Award.svg";
import cupBg from "../../../../public/images/Badge.svg";
import BannerLoading from "./BannerLoading";
import { COLOR_BLACK } from "@/utils/theme";

const GoldenRing = styled("div")(({ theme }: { theme: Theme }) => ({
  width: 42,
  height: 42,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  // top: "10%",
  top: "50%",
  left: "26px",
  transform: "translateY(-50%)",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${cupBg.src})`,
  [theme.breakpoints.down("sm")]: {
    width: 28,
    height: 28,
    // top: "14%",
    top: "50%",
    left: "20px",
    transform: "translateY(-50%)",
  },
  // "@media (max-width:390px)": {
  //   width: 33,
  //   height: 33,
  //   // top: "14%",
  //   top: "50%",
  //   left: "26px",
  //   transform: "translateY(-50%)",
  // },
}));

const ImageBg = styled("img")(({ theme }) => ({
  display: "block",
  width: "100%",
  minWidth: "100%",
  height: "48px ",
  maxHeight: "48px ",
  objectFit: "cover",
  margin: "12px 0px",
  borderRadius: "60px",
  // /* 13 inch laptop */
  // "@media screen and (max-width: 1366px)": {
  //   objectFit: "contain",
  // },
  // /* 14 inch laptop */
  "@media screen and (max-width: 1440px) and (min-width: 1367px)": {
    objectFit: "contain",
  },
  [theme.breakpoints.down("sm")]: {
    height: "48px",
    maxHeight: "48px",
    objectFit: "cover",
    marginBottom: 0,
  },
  // "@media (max-width:390px)": {
  //   height: "100%",
  //   maxHeight: "100%",
  //   objectFit: "fill",
  //   marginBottom: 0,
  // },
}));

const ImageCup = styled(Image)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    height: 18,
    width: 18,
  },
}));

const TextAwardName = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  position: "absolute",
  // top: "26%",
  top: "50%",
  transform: "translateY(-50%)",
  left: "76px",
  fontSize: "14px",
  lineHeight: "20px",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "calc(100% - 92px)",
  color: COLOR_BLACK,
  [theme.breakpoints.down("sm")]: {
    left: "55px",
  },
  // /* 13 inch laptop */
  // "@media screen and (max-width: 1366px)": {
  //   left: "18.5%",
  // },
  // /* 14 inch laptop */
  // "@media screen and (max-width: 1440px) and (min-width: 1367px)": {
  //   left: "17.5%",
  // },
  // /* 15 inch laptop */
  // "@media screen and (min-width: 1441px) and (max-width: 1600px)": {
  //   left: "76px",
  // },
  // Ipad
  // [theme.breakpoints.down("lg")]: {
  //   left: "25%",
  // },
  // [theme.breakpoints.down("sm")]: {
  //   left: "76px",
  // },
}));

export default function Banner({ imgAward, awardName }: { imgAward: string; awardName: string }) {
  const [loaded, setLoaded] = useState(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const img = new (window.Image as { new(): HTMLImageElement })();
    img.src = bannerBg.src;
    img.onload = () => setLoaded(true);
  }, []);

  return (
    <>
      {loaded ? (
        <Box sx={{ position: "relative", height: "48px", width: "100%" }}>
          <ImageBg src={bannerBg.src} alt="banner" />
          <GoldenRing>
            {imgAward && !imageError ? (
              <ImageCup
                src={imgAward ?? "/images/cup.png"}
                alt="Trophy"
                width={43}
                height={38}
                style={{
                  objectFit: "contain",
                  filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                }}
                onError={() => setImageError(true)}
              />
            ) : (
              <TrophyIcon
                sx={{
                  fontSize: { xs: 20, sm: 20, md: 24 },
                  color: "#ffd700",
                  filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                }}
              />
            )}
          </GoldenRing>
          <TextAwardName variant="subtitle1">
            {capitalizeWords(textSliceLimit(awardName, isMobile ? 20 : 25, false))}
            {/* {capitalizeWords(textSliceLimit("NGƯỜI CÁN BỘ CÔNG ĐOÀN CỦA CHÚNG TÔI 2025", isMobile ? 25 : 25, false))} */}
          </TextAwardName>
        </Box >
      ) : (
        <BannerLoading />
      )
      }
    </>
  );
}
