"use client";

import { RootState } from "@/store/store";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import Banner from "./Banner";
import FilterSuggestionDate from "./FilterSuggestionDate";
import Posts from "./Posts";
import { Posts as PostType } from "@/data-access/generated/controller-types";

type IProps = {
  data: PostType[];
};

const HomeContainer = styled("div")(({ theme }) => ({
  width: "60%",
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
  console.log("data", data);
  const profile = useSelector((state: RootState) => state.authUser.current);

  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      <HomeContainer>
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
        <FilterSuggestionDate />
        <Banner />
        <Posts data={data} />
      </HomeContainer>
    </Box>
  );
}
