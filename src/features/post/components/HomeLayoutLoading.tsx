"use client";

import { RootState } from "@/store/store";
import ShareIcon from "@mui/icons-material/Share";
import { Box, Chip, Skeleton, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import BannerLoading from "./BannerLoading";

const HomeLayoutContainer = styled(Box)(({ theme }) => ({
  width: "40%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  backgroundColor: "#FFFFFF",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 12px",
  },
}));

export default function HomeLayout() {
  const t = useTranslations("HomePage");
  const tFilter = useTranslations("common.filter");
  const profile = useSelector((state: RootState) => state.authUser.current);
  const dataOptions = [
    {
      id: "all",
      name: tFilter("all"),
    },
    {
      id: "today",
      name: tFilter("today"),
    },
    {
      id: "yesterday",
      name: tFilter("yesterday"),
    },
    {
      id: "this_week",
      name: tFilter("this_week"),
    },
    {
      id: "last_week",
      name: tFilter("last_week"),
    },
    {
      id: "this_month",
      name: tFilter("this_month"),
    },
    {
      id: "last_month",
      name: tFilter("last_month"),
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#FFFFFF" }}>
      <HomeLayoutContainer>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 550,
            mb: 4,
            mt: {
              sm: 2,
              xs: 2,
            },
            wordBreak: "break-word",
          }}
        >
          {`${t("welcome")}${Boolean(profile?.displayName) ? `, ${profile?.displayName}` : ""}`}
        </Typography>
        <Box className="filter-container" sx={{ display: "flex", gap: 1, overflowX: "auto", overflow: "auto" }}>
          {dataOptions.map((item) => (
            <Chip
              label={item.name}
              key={item.id}
              variant="outlined"
              sx={{
                cursor: "pointer",
                borderRadius: "12px",
              }}
            />
          ))}
        </Box>
        <Box sx={{ display: "flex" }}>
          <Skeleton
            variant="rectangular"
            sx={{
              width: "100%",
              height: "70px",
              borderRadius: "24px",
              marginTop: "28px",
              marginBottom: "24px",
              "@media (max-width:600px)": {
                height: "40px",
                marginTop: "24px",
              },
            }}
          />
        </Box>
        {[1, 2, 3].map((it) => (
          <Box sx={{ marginBottom: "12px", paddingBottom: "12px" }} key={it}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Skeleton variant="circular" width={48} height={48} />
                <Box sx={{ ml: 1 }}>
                  <Skeleton variant="text" width={120} height={20} />
                  <Skeleton variant="text" width={80} height={16} />
                </Box>
              </Box>
              <ShareIcon sx={{ fontSize: 18, opacity: 0.3 }} />
            </Box>
            <Box sx={{ marginTop: "12px", marginBottom: "12px" }}>
              <Skeleton
                variant="rectangular"
                sx={{
                  width: "100%",
                  height: "150px",
                  borderRadius: "12px",
                }}
              />

              <Box sx={{ mt: 2 }}>
                <Skeleton variant="text" width="90%" height={20} />
                <Skeleton variant="text" width="80%" height={20} />
                <Skeleton variant="text" width="60%" height={20} />
              </Box>
            </Box>
          </Box>
        ))}
      </HomeLayoutContainer>
    </Box>
  );
}
