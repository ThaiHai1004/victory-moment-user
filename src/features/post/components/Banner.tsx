"use client";

import { textSliceLimit } from "@/utils/formatter";
import { EmojiEvents as TrophyIcon } from "@mui/icons-material";
import { Box, styled, Theme, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import bannerBg from "../../../../public/images/Award.svg";
import cupBg from "../../../../public/images/Badge.svg";
import BannerLoading from "./BannerLoading";

const GoldenRing = styled("div")(({ theme }: { theme: Theme }) => ({
  width: 42,
  height: 42,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  top: "3%",
  left: "6%",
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
  minWidth: "100%",
  height: "48px",
  objectFit: "cover",
  margin: "12px 0px",
  [theme.breakpoints.down("sm")]: {
    height: "60px",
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
  top: "26%",
  left: "15%",
  fontSize: "14px",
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
          <TextAwardName variant="subtitle1"> {textSliceLimit(awardName, isMobile ? 20 : 55, false)}</TextAwardName>
        </Box>
      ) : (
        <BannerLoading />
      )}
    </>
  );
}
