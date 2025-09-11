"use client";

import { RootState } from "@/store/store";
import { INewFeed } from "@/types/models/post";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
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
    padding: "0px 12px",
  },
}));

export default function HomeLayout() {
  const t = useTranslations("HomePage");
  const profile = useSelector((state: RootState) => state.authUser.current);

  const { data, loading, error, refetch } = useGetNewsFeedQuery({
    variables: {
      form: {
        duration: "all",
        limit: 20,
        offset: 0,
      },
    },
    fetchPolicy: "cache-and-network",
  });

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
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: "40px",
              wordBreak: "break-word",
              mr: 1.5,
            }}
          >
            {`${t("welcome")}${Boolean(profile?.displayName) ? `, ${profile?.displayName}` : ""}`}
          </Typography>
          <img
            src="/icons/hand_welcome.jpg"
            alt="hand"
            style={{ height: "36px", width: "36px", marginBottom: "5px" }}
          />
        </Box>
        <FilterSuggestionDate />
        <Box
          sx={{
            mt: {
              lg: 3,
              sm: 2.5,
              xs: 2.5,
            },
          }}
        >
          <Posts data={data?.getNewsFeed as unknown as INewFeed[]} loading={loading} />
        </Box>
      </HomeContainer>
    </Box>
  );
}
