"use client";

import { Box, Paper, styled, Theme, Typography, useMediaQuery, useTheme } from "@mui/material";
import bannerBg from "../../../../public/images/banner-bg.svg";
import cupBg from "../../../../public/images/banner-cup.svg";
import { useEffect, useState } from "react";
import BannerLoading from "./BannerLoading";
import { EmojiEvents as TrophyIcon } from "@mui/icons-material";
import Image from "next/image";
import { textSliceLimit } from "@/utils/formatter";

const GoldenRing = styled(Box)(({ theme }: { theme: Theme }) => ({
  width: 60,
  height: 60,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  top: 22,
  left: 34,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${cupBg.src})`,
  [theme.breakpoints.down("sm")]: {
    width: 35,
    height: 35,
    top: 12,
    left: 26,
  },
}));

const ImageBg = styled("img")(({ theme }) => ({
  display: "block",
  width: "100%",
  height: "108px",
  margin: "12px 0px",
  objectFit: "fill",
  borderRadius: "24px",
  // backgroundSize: "cover",
  // backgroundRepeat: "no-repeat",
  // backgroundImage: `url(${bannerBg.src})`,
  [theme.breakpoints.down("sm")]: {
    height: "60px",
    backgroundSize: "contain",
    marginBottom: "0px",
  },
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
  top: 42,
  left: 105,
  [theme.breakpoints.down("sm")]: {
    top: 18,
    left: 72,
  },
}));

export default function Banner({ imgAward, awardName }: { imgAward: string; awardName: string }) {
  const [loaded, setLoaded] = useState(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const img = new (window.Image as { new (): HTMLImageElement })();
    img.src = bannerBg.src;
    img.onload = () => setLoaded(true);
  }, []);

  return (
    <>
      {loaded ? (
        <Box sx={{ position: "relative" }}>
          <ImageBg src={bannerBg.src} alt="banner" />
          <GoldenRing>
            {imgAward && !imageError ? (
              <ImageCup
                src={imgAward ?? "/images/cup.png"}
                alt="Trophy"
                width={30}
                height={30}
                style={{
                  objectFit: "contain",
                  filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                }}
                onError={() => setImageError(true)}
              />
            ) : (
              <TrophyIcon
                sx={{
                  fontSize: { xs: 100, sm: 120, md: 140 },
                  color: "#ffd700",
                  filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                }}
              />
            )}
          </GoldenRing>
          <TextAwardName variant="subtitle1"> {textSliceLimit(awardName, isMobile ? 20 : 55, false)}</TextAwardName>
        </Box>
      ) : (
        <BannerLoading />
      )}
    </>
  );
}
