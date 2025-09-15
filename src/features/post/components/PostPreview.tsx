"use client";

import { RootState } from "@/store/store";
import { Box, Divider, Typography } from "@mui/material";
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
};

const PostPreviewContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "60%",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    padding: "10px 14px",
  },
}));

export const PostPreviewActions = styled("div")(({ theme }) => ({
  width: "95%",
  display: "flex",
  justifyContent: "center",
  gap: 20,
  padding: "10px 14px",
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    justifyContent: "space-between",
    gap: 2,
    padding: "10px 14px",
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
}: IProps) {
  const t = useTranslations("common");
  const profile = useSelector((state: RootState) => state.authUser.current);

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PostPreviewContainer sx={{ ...(fullWidth && { width: "100%" }) }}>
        {!isNotTitle && (
          <>
            <Typography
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
            </Typography>
            <Divider sx={{ mt: 1, mb: 1 }} />
          </>
        )}
        <Banner imgAward={imgAward} awardName={awardName} />
        <PostItem
          isHtml
          isPreview
          data={{
            id: "preview",
            userId: profile?.id || "",
            name: profile?.displayName || `${profile?.firstName || "-"} ${profile?.lastName || "-"}`,
            avatarUrl: profile?.avatarUrl || "",
            description,
            thumbnail,
            images,
            award: { imageUrl: "", name: "" },
          }}
        />
      </PostPreviewContainer>
    </Box>
  );
}
