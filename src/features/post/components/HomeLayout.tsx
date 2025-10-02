"use client";

import { DurationFilter, InputMaybe } from "@/data-access/generated/controller-types";
import useError from "@/hooks/useError";
import { RootState } from "@/store/store";
import { INewFeed } from "@/types/models/post";
import { textSliceLimit } from "@/utils/formatter";
import { Box, Skeleton, Typography, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useGetNewsFeedQuery } from "../hooks/model";
import FilterSuggestionDate from "./FilterSuggestionDate";
import Posts from "./Posts";

const HomeContainer = styled("div")(({ theme }) => ({
  width: "40%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  backgroundColor: "#fff",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 24px",
  },
}));

const WelcomeText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "40px",
  // wordBreak: "break-word",
  whiteSpace: "nowrap",
  marginRight: "16px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "28px",
  },
}));

export default function HomeLayout() {
  console.log("homepage test dev =====>");
  const t = useTranslations("HomePage");
  const profile = useSelector((state: RootState) => state.authUser.current);
  const { getGraphQLErrorMessage } = useError();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { data, loading, error, refetch } = useGetNewsFeedQuery({
    variables: {
      form: {
        duration: "all",
        limit: 100,
        offset: 0,
      },
    },
    fetchPolicy: "cache-and-network",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleFilter = (val: string) => {
    void refetch({
      form: { duration: val as InputMaybe<DurationFilter>, limit: 100, offset: 0 },
    });
  };

  if (error) {
    toast.error(getGraphQLErrorMessage(error));
  }

  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      <HomeContainer>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 4,
            mt: {
              sm: 2,
              xs: 2,
            },
          }}
        >
          <WelcomeText variant="h4">
            {textSliceLimit(
              `${t("welcome")}${Boolean(profile?.displayName) ? `, ${profile?.displayName}` : ""}`,
              isMobile ? 17 : 30,
              false,
            )}
          </WelcomeText>
          <motion.img
            src="/icons/hand_welcome.jpg"
            alt="hand"
            style={{
              height: "36px",
              width: "36px",
              marginBottom: "5px",
            }}
            animate={{
              rotate: [0, 25, -15, 25, -10, 15, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
          />
        </Box>
        <FilterSuggestionDate onFilter={handleFilter} />
        <Box
          sx={{
            mt: {
              lg: 3,
              sm: 2.5,
              xs: 2.5,
            },
          }}
        >
          {loading ? (
            [1, 2, 3].map((it) => (
              <Box key={it}>
                <Skeleton
                  variant="rectangular"
                  sx={{
                    width: "100%",
                    height: "48px",
                    borderRadius: "16px",
                    "@media (max-width:390px)": {
                      height: "45px",
                    },
                    "@media (max-width:600px)": {
                      height: "45px",
                    },
                  }}
                />
                <Box
                  sx={{
                    marginTop: "20px",
                    marginBottom: "12px",
                    paddingBottom: "12px",
                    borderBottom: "1px solid #F4F5F6",
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Skeleton variant="circular" width={48} height={48} />
                      <Box sx={{ ml: 1 }}>
                        <Skeleton variant="text" width={120} height={20} />
                        <Skeleton variant="text" width={80} height={16} />
                      </Box>
                    </Box>
                    <img
                      src="/icons/share.svg"
                      alt="share-icon"
                      style={{ height: "22px", width: "22px", cursor: "pointer", marginRight: "3px" }}
                    />
                  </Box>
                  <Box sx={{ marginTop: "16px", marginBottom: "24px" }}>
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
              </Box>
            ))
          ) : data?.getNewsFeed?.length ? (
            <Posts data={data?.getNewsFeed as unknown as INewFeed[]} />
          ) : (
            <Box sx={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
              <Image src="/images/corner_empty.svg" alt="empty" width={320} height={320} />
              {/* <p className="text-muted fs-medium data--content text-center m-0">{t("empty_text")}</p> */}
            </Box>
          )}
        </Box>
      </HomeContainer>
    </Box>
  );
}
