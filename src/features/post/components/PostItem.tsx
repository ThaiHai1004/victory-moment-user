"use client";

import NxDialog from "@/components/common/NxDialog";
import NxShare from "@/components/common/NxShare";
import NoteIcon from "@/components/icon/NoteIcon";
import { useGuestDialog } from "@/hooks/useGuestDialog";
import { ROUTER_MY_CORNER, ROUTER_SOMEONE_CORNER } from "@/types/models/path";
import { textSliceLimit, timeAgo } from "@/utils/formatter";
import theme, { COLOR_BLACK } from "@/utils/theme";
import { BProgress } from "@bprogress/core";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import Image, { ImageProps } from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import avatarDefault from "../../../../public/images/avatar-default.svg";
import postDefault from "../../../../public/images/post-default.png";

export type IDataPost = {
  id: string;
  userId: string;
  name: string;
  avatarUrl?: string;
  description: string;
  thumbnail: string;
  images: string[];
  updatedAt?: string;
  award: {
    id: string;
    imageUrl: string;
    name: string;
  };
};

type IProps = {
  isHtml?: boolean;
  isPreview?: boolean;
  hideShare?: boolean;
  isRedirect?: boolean;
  data: IDataPost;
  idAuth?: string;
};

const PostContainer = styled("div")(({}) => ({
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
  marginTop: "16px",
  marginBottom: "24px",
  ".swiper-pagination": {
    height: "16px",
    width: "fit-content",
    bottom: "10px",
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    borderRadius: "24px",
  },
  ".swiper-pagination-bullet": {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    marginBottom: "6px !important",
  },
  ".swiper-pagination-bullet-active": {
    backgroundColor: "rgba(255, 255, 255, 1) !important",
  },
  ".swiper-button-next": {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    color: "rgba(255, 255, 255, 1) !important",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    svg: {
      width: "60%",
      height: "60%",
    },
    marginRight: "4px",
  },
  ".swiper-button-prev": {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    color: "rgba(255, 255, 255, 1) !important",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    svg: {
      width: "60%",
      height: "60%",
    },
    marginLeft: "4px",
  },
}));

type PostImageProps = ImageProps & { isPreview?: boolean };

const PostImage = styled(Image, {
  shouldForwardProp: (prop) => prop !== "isPreview",
})<PostImageProps>(({ theme, isPreview }) => ({
  width: "100% !important",
  height: "auto !important",
  maxHeight: isPreview ? "327px" : "468px",
  borderRadius: "16px",
  border: "1px solid #F4F5F6",
  objectFit: "contain",
  objectPosition: "center",
  [theme.breakpoints.down("sm")]: {
    maxHeight: "327px",
  },
}));
const SwiperImage = styled("img")<{ isPreview?: boolean }>(({ theme, isPreview }) => ({
  width: "100%",
  maxHeight: isPreview ? "327px" : "468px",
  objectFit: "cover",
  objectPosition: "center",
  [theme.breakpoints.down("sm")]: {
    maxHeight: "327px",
  },
}));

const defaultData = {
  id: "default",
  name: "Victory moment",
  avatarUrl: "",
  description:
    "The VAO and VLAO 2025 golf tournaments are the Vietnam Amateur Open Men's and Women's Championships, organized by the Vietnam Golf Association (VGA) and VG Corp. The tournament takes place at Dalat Palace Golf Club from June 11 to 14, with the participation of the top amateur golfers in Vietnam. VAO stands for Vietnam Amateur Open (men's tournament), and VLAO stands for Vietnam Ladies Amateur Open (women's tournament).",
  thumbnail: postDefault.src,
};

export default function PostItem({
  data,
  isHtml = false,
  isPreview = false,
  hideShare = false,
  isRedirect = false,
  idAuth,
}: IProps) {
  const t = useTranslations("common");
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [show, setShow] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(!data.thumbnail);
  const router = useRouter();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const { requireLogin, GuestDialogProps, profile: guestProfile } = useGuestDialog();
  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [data.thumbnail]);

  const handleRedirectCorner = () => {
    if (!isRedirect) return;

    if (idAuth === data.userId) {
      BProgress.start();
      router.push(ROUTER_MY_CORNER);
    } else {
      BProgress.start();
      router.push(`${ROUTER_SOMEONE_CORNER}/${data.userId}`);
    }
  };

  return (
    <PostContainer sx={{ lineHeight: "24px" }}>
      <PostHeader className="data--between">
        <Box onClick={handleRedirectCorner} sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
          <Image
            src={data.avatarUrl || avatarDefault.src}
            width={48}
            height={48}
            loading="lazy"
            alt="user-avatar"
            style={{ borderRadius: "50%" }}
          />
          <Box sx={{ ml: 1.5, py: "3px" }}>
            <p className="fw-600 m-0 pb-2 fs-base">{data.name || defaultData.name}</p>
            <p className="text-muted fs-medium m-0">{isPreview ? t("default_ago") : timeAgo(data.updatedAt ?? "")}</p>
          </Box>
        </Box>
        {!hideShare && (
          <img
            onClick={() => requireLogin(() => setIsShareModalOpen(true))}
            src="/icons/share.svg"
            alt="share-icon"
            style={{ height: "22px", width: "22px", cursor: "pointer", marginRight: "3px" }}
          />
        )}
      </PostHeader>
      <PostBody>
        {/* {!loaded && (
          <Skeleton
            variant="rectangular"
            sx={{ width: "100%", height: "150px", borderRadius: "12px", marginTop: "-5px" }}
          />
        )} */}
        {data.thumbnail && (
          <PostImage
            ref={imgRef}
            src={data.thumbnail || postDefault.src}
            alt="post-img"
            isPreview={isPreview}
            width={800}
            height={600}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            style={{
              display: data.images && data.images.length !== 1 && data.images.length !== 0 ? "none" : "block",
            }}
          />
        )}
        {data.images && data.images.length !== 1 && data.images.length !== 0 && (
          <Swiper
            spaceBetween={10}
            slidesPerView={1}
            loop={true}
            navigation={loaded}
            pagination={loaded ? { clickable: true } : false}
            modules={[Pagination, Navigation]}
          >
            {data.images.map((item, index) => (
              <SwiperSlide key={`slider_${index}`}>
                <SwiperImage src={item} alt={`post-img_${index}`} className="br-16" isPreview={isPreview} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        {show ? (
          <Box
            sx={{
              wordBreak: "break-word",
              fontSize: "14px",
              lineHeight: "24px",
              fontWeight: 400,
              color: COLOR_BLACK,
              "& p": {
                margin: 0,
                display: "inline",
              },
              my: (data.description || defaultData.description).length > 0 ? 2 : undefined,
            }}
          >
            {isHtml ? (
              <div
                className="data--inline w-fit"
                dangerouslySetInnerHTML={{ __html: data.description || defaultData.description }}
                style={{ display: "inline" }}
              />
            ) : (
              <span className="data--content data--inline">{data.description || defaultData.description}</span>
            )}
            <span
              onClick={() => setShow(false)}
              className="data--content data--inline pointer fw-600"
              style={{ marginLeft: "4px", fontSize: "14px", lineHeight: "24px", fontWeight: 600, color: COLOR_BLACK }}
            >
              {t("collapse")}
            </span>
          </Box>
        ) : (
          <Box
            sx={{
              wordBreak: "break-word",
              fontSize: "14px",
              lineHeight: "24px",
              fontWeight: 400,
              color: COLOR_BLACK,
              "& p": {
                margin: 0,
                display: "inline",
              },
              my: (data.description || defaultData.description).length > 0 ? 2 : undefined,
            }}
          >
            {isHtml ? (
              <div
                className="data--inline w-fit"
                dangerouslySetInnerHTML={{
                  __html: textSliceLimit(data.description || defaultData.description, 197, false) ?? "",
                }}
                style={{ display: "inline" }}
              />
            ) : (
              <span className="data--content data--inline">
                {textSliceLimit(data.description || defaultData.description, 197, false)}
              </span>
            )}
            {(data.description || defaultData.description).length > 200 && (
              <span
                onClick={() => setShow(true)}
                className="data--content data--inline pointer fw-600"
                style={{ marginLeft: "1px", fontSize: "14px", lineHeight: "24px", fontWeight: 600, color: COLOR_BLACK }}
              >
                {t("see_more")}
              </span>
            )}
          </Box>
        )}
      </PostBody>
      {isShareModalOpen && (
        <NxShare
          open={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          title={`${data?.award?.name || "Victory Moment"}`}
          url={`https://victory-moment-user.vercel.app/corner/${data.award.id}/${data.userId}`}
          thumbnail={data.thumbnail || data?.award?.imageUrl || ""}
        />
      )}
      <NxDialog
        {...GuestDialogProps}
        icon={<NoteIcon active={false} width={50} height={50} />}
        title={tGuestLogin("title")}
        confirmText={tGuestLogin("confirmText")}
        closeText={tGuestLogin("closeText")}
      >
        <Typography>{tGuestLogin("description")}</Typography>
      </NxDialog>
    </PostContainer>
  );
}
