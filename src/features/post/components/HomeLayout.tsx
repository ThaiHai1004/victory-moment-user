"use client";

import { Posts as PostType } from "@/data-access/generated/controller-types";
import { RootState } from "@/store/store";
import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import FilterSuggestionDate from "./FilterSuggestionDate";
import Posts from "./Posts";
import { HomeContainer } from "../components.style";

type IProps = {
  data: PostType[];
};

export default function HomeLayout({ data }: IProps) {
  const t = useTranslations("HomePage");
  const profile = useSelector((state: RootState) => state.authUser.current);

  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      <HomeContainer>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 550,
            fontSize: "34px",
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
        {/* <Box sx={{ display: "flex" }}>
          <Banner />
        </Box> */}
        <Posts data={data} />
      </HomeContainer>
    </Box>
  );
}
