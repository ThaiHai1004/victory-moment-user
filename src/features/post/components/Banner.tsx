"use client";

import { textSliceLimit } from "@/utils/formatter";
import { EmojiEvents as TrophyIcon } from "@mui/icons-material";
import { Box, styled, Theme, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import bannerBg from "../../../../public/images/Award.svg";
import BannerLoading from "./BannerLoading";
import { GoldenRing, ImageBg, ImageCup, TextAwardName } from "../components.style";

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
                  fontSize: { xs: 20, sm: 20, md: 30 },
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
