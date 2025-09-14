"use client";

import { textSliceLimit, timeAgo } from "@/utils/formatter";
import { Box, Skeleton } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import avatarDefault from "../../../../public/images/avatar-default.svg";
import postDefault from "../../../../public/images/post-default.png";
import { ROUTER_SOMEONE_CORNER } from "@/types/models/path";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import theme, { COLOR_BLACK } from "@/utils/theme";

export type IDataPost = {
  id: string;
  name: string;
  avatarUrl?: string;
  description: string;
  thumbnail: string;
  updatedAt?: string;
  award: {
    imageUrl: string;
    name: string;
  };
};

type IProps = {
  isHtml?: boolean;
  isPreview?: boolean;
  data: IDataPost;
};

const PostContainer = styled("div")(({ }) => ({
  width: "100%",
  marginTop: "20px",
  // marginBottom: "12px",
  // paddingBottom: "12px",
  borderBottom: "1px solid #F4F5F6",
  [theme.breakpoints.down("sm")]: {
    borderBottom: "none",
  },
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

const defaultData = {
  id: "default",
  name: "Victory moment",
  avatarUrl: "",
  description:
    "The VAO and VLAO 2025 golf tournaments are the Vietnam Amateur Open Men's and Women's Championships, organized by the Vietnam Golf Association (VGA) and VG Corp. The tournament takes place at Dalat Palace Golf Club from June 11 to 14, with the participation of the top amateur golfers in Vietnam. VAO stands for Vietnam Amateur Open (men's tournament), and VLAO stands for Vietnam Ladies Amateur Open (women's tournament).",
  thumbnail: postDefault.src,
};

export default function PostItem({ data, isHtml = false, isPreview = false }: IProps) {
  const t = useTranslations("common");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [show, setShow] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(!data.thumbnail);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [data.thumbnail]);

  return (
    <PostContainer sx={{ lineHeight: "24px" }}>
      <PostHeader className="data--between">
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Image
            src={data.avatarUrl || avatarDefault.src}
            width={48}
            height={48}
            alt="user-avatar"
            style={{ borderRadius: "50%" }}
          />
          <Box sx={{ ml: 1 }}>
            <p className="fw-600 m-0 pb-2">{data.name || defaultData.name}</p>
            <p className="text-muted m-0">{isPreview ? t("default_ago") : timeAgo(data.updatedAt ?? "")}</p>
          </Box>
        </Box>
        <img src="/icons/share.svg" alt="share-icon" style={{ height: "26px", width: "26px", cursor: "pointer" }} />
      </PostHeader>
      <PostBody>
        {!loaded && <Skeleton variant="rectangular" sx={{ width: "100%", height: "150px", borderRadius: "12px" }} />}
        {data.thumbnail && (
          <img
            ref={imgRef}
            src={data.thumbnail || postDefault.src}
            alt="post-img"
            onLoad={() => {
              setLoaded(true);
            }}
            onError={() => {
              setLoaded(true);
            }}
            style={{
              width: "100%",
              borderRadius: "16px",
              display: data.images && data.images.length !== 1 && data.images.length !== 0 ? "none" : "block",
              border: "1px solid #F4F5F6",
              maxHeight: "390px",
            }}
          />
        )}
        {show ? (
          <Box sx={{
            wordBreak: "break-word", fontSize: "14px", lineHeight: "24px", fontWeight: 400, color: COLOR_BLACK,
          }}>
            {isHtml ? (
              <div
                className="data--inline w-fit"
                dangerouslySetInnerHTML={{ __html: data.description || defaultData.description }}
              />
            ) : (
              <p className="data--content data--inline">{data.description || defaultData.description}</p>
            )}
            <p onClick={() => setShow(false)} className="data--content data--inline pl-8 pointer fw-600">
              {t("collapse")}
            </p>
          </Box>
        ) : (
          <Box sx={{ wordBreak: "break-word", fontSize: "14px", lineHeight: "24px", fontWeight: 400, color: COLOR_BLACK }}>
            {isHtml ? (
              <div
                className="data--inline w-fit"
                dangerouslySetInnerHTML={{
                  __html: textSliceLimit(data.description || defaultData.description, 200, true) ?? "",
                }}
              />
            ) : (
              <p className="data--content data--inline">
                {textSliceLimit(data.description || defaultData.description, 200, true)}
              </p>
            )}
            {(data.description || defaultData.description).length > 200 && (
              <p onClick={() => setShow(true)} className="data--content data--inline pl-8 pointer fw-600">
                {t("see_more")}
              </p>
            )}
          </Box>
        )}
      </PostBody>
    </PostContainer>
  );
}
