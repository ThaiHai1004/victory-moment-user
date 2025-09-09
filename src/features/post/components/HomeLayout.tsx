"use client";

import { Posts as PostType } from "@/data-access/generated/controller-types";
import { RootState } from "@/store/store";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import FilterSuggestionDate from "./FilterSuggestionDate";
import Posts from "./Posts";

type IProps = {
  data: PostType[];
};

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

export default function HomeLayout({ data }: IProps) {
  const t = useTranslations("HomePage");
  const profile = useSelector((state: RootState) => state.authUser.current);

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
              fontWeight: 550,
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
        {/* <Box sx={{ display: "flex" }}>
          <Banner />
        </Box> */}
        <Posts data={data} />
      </HomeContainer>
    </Box>
  );
}
