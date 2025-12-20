"use client";

import { RootState } from "@/store/store";
import theme, { COLOR_BLACK } from "@/utils/theme";
import { Box, Divider, Typography, useMediaQuery } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import Banner from "./Banner";
import PostItem from "./PostItem";

type IProps = {
  isNotTitle?: boolean;
  description: string;
  thumbnail: string;
  images: string[];
  fullWidth?: boolean;
  imgAward: string;
  awardName: string;
  isPreview?: boolean;
  tagList?: { id: string; name: string }[];
};

const PostPreviewContainer = styled("div")(({ theme }) => ({
  position: "relative",
  maxWidth: "400px",
  [theme.breakpoints.down("sm")]: {
    maxWidth: "327px",
    width: "100%",
    padding: "14px 0px 0px 0px",
  },
}));

export const PostPreviewActions = styled("div")(({ theme }) => ({
  maxWidth: "400px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "24px 0px",
  gap: 20,
  [theme.breakpoints.down("sm")]: {
    gap: 18,
    padding: "0px 24px 10px 24px",
  },
}));

export default function PostPreview({
  description,
  thumbnail,
  fullWidth = false,
  imgAward,
  awardName,
  images,
  isNotTitle = false,
  isPreview = false,
  tagList = [],
}: IProps) {
  const t = useTranslations("common");
  const profile = useSelector((state: RootState) => state.authUser.current);
  const mobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PostPreviewContainer sx={{ ...(fullWidth && { maxWidth: "100% !important" }) }}>
        {!isNotTitle && (
          <>
            {/* <Typography
              variant="h5"
              sx={{
                fontWeight: 550,
                mt: {
                  sm: 1,
                  lg: 2,
                },
                "@media (max-width:600px)": {
                  textAlign: "center",
                },
              }}
            >
              {t("preview")}
            </Typography> */}
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                fontSize: 20,
                lineHeight: "28px",
                color: COLOR_BLACK,
                textAlign: "center",
                padding: "16px 24px",
                ...(!isPreview
                  ? {
                      mt: {
                        sm: 1,
                        lg: 2,
                      },
                    }
                  : { mt: "none" }),
                [theme.breakpoints.down("sm")]: {
                  padding: "0",
                },
              }}
            >
              {t("preview")}
            </Typography>
            {!mobile && <Divider sx={{ mt: 1, mb: 1 }} />}
          </>
        )}
        {/* <Divider sx={{ mt: 1, mb: 1 }} /> */}
        <Banner imgAward={imgAward} awardName={awardName} isPreview={isPreview} onNavigate={() => {}} awardId={""} />
        <PostItem
          isHtml
          isPreview={isPreview}
          hideShare
          data={{
            id: "preview",
            userId: profile?.id || "",
            name: profile?.displayName || `${profile?.firstName || "-"} ${profile?.lastName || "-"}`,
            avatarUrl: profile?.avatarUrl || "",
            description,
            thumbnail: thumbnail || imgAward,
            images,
            award: { id: "", imageUrl: "", name: "" },
            sharingUrl: "",
          }}
          tagList={tagList}
        />
      </PostPreviewContainer>
    </Box>
  );
}
