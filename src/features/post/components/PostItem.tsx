"use client";

import { styled } from "@mui/material/styles";
import postDefault from "../../../../public/images/post-default.png";
import avatarDefault from "../../../../public/images/avatar-default.svg";
import Image from "next/image";
import { Box, Button } from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import { useState } from "react";
import { textSliceLimit } from "@/utils/formatter";
import { useTranslations } from "next-intl";

type IProps = {
  data: {
    id: string;
    name: string;
  };
};

const PostContainer = styled("div")(({}) => ({
  width: "100%",
  marginBottom: "12px",
  paddingBottom: "12px",
  borderBottom: "1px solid #F4F5F6",
}));

const PostHeader = styled("div")(({ theme }) => ({
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
}));

const PostBody = styled("div")(({ theme }) => ({
  width: "100%",
  marginTop: "12px",
  marginBottom: "12px",
}));

const descriptionPost =
  "The VAO and VLAO 2025 golf tournaments are the Vietnam Amateur Open Men's and Women's Championships, organized by the Vietnam Golf Association (VGA) and VG Corp. The tournament takes place at Dalat Palace Golf Club from June 11 to 14, with the participation of the top amateur golfers in Vietnam. VAO stands for Vietnam Amateur Open (men's tournament), and VLAO stands for Vietnam Ladies Amateur Open (women's tournament).";

export default function PostItem({ data }: IProps) {
  const t = useTranslations("common");
  const [show, setShow] = useState<boolean>(false);

  return (
    <PostContainer>
      <PostHeader>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Image src={avatarDefault.src} width={40} height={40} alt="user-avatar" style={{ borderRadius: "50%" }} />
          <Box sx={{ ml: 1 }}>
            <p className="fw-600 m-0 pb-2">{data.name}</p>
            <p className="text-muted m-0">9 hours ago</p>
          </Box>
        </Box>
        <ShareIcon sx={{ fontSize: 18, cursor: "pointer" }} />
      </PostHeader>
      <PostBody>
        <img src={postDefault.src} alt="post-img" style={{ width: "100%" }} />
        {show ? (
          <Box sx={{ wordBreak: "break-word" }}>
            <p className="data--content data--inline">{descriptionPost}</p>
            <p onClick={() => setShow(false)} className="data--content data--inline pl-8 pointer fw-600">
              {t("collapse")}
            </p>
          </Box>
        ) : (
          <Box sx={{ wordBreak: "break-word" }}>
            <p className="data--content data--inline">{textSliceLimit(descriptionPost, 200, true)}</p>
            <p onClick={() => setShow(true)} className="data--content data--inline pl-8 pointer fw-600">
              {t("see_more")}
            </p>
          </Box>
        )}
      </PostBody>
    </PostContainer>
  );
}
