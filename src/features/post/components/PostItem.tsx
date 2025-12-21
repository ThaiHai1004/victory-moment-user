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
// import { Navigation, Pagination } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import avatarDefault from "../../../../public/images/avatar-default.svg";
import postDefault from "../../../../public/images/post-default.png";
import { TagList } from "./TagList";

export type IDataPost = {
  id: string;
  userId: string;
  name: string;
  avatarUrl?: string;
  description: string;
  thumbnail: string;
  images: string[];
  updatedAt?: string;
  sharingUrl: string;
  award: {
    id: string;
    imageUrl: string;
    name: string;
  };
  tagAwards?: {
    id: string;
    tagId: string;
    name: string;
  }[];
};

type IProps = {
  isHtml?: boolean;
  isPreview?: boolean;
  hideShare?: boolean;
  isRedirect?: boolean;
  data: IDataPost;
  idAuth?: string;
  tagList?: { id: string; name: string }[];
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
    width: "fit-content !important",
    bottom: "10px !important",
    position: "absolute",
    left: "50% !important",
    transform: "translateX(-50%) !important",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    borderRadius: "24px !important",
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

const PostImage = styled("img", {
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

const GridWrapper = styled("div")<{
  count: number;
  isPreview?: boolean;
}>(({ count, isPreview }) => {
  const height = isPreview ? "327px" : "468px";
  const gap = "6px";

  const baseGrid = {
    display: "grid",
    gap,
    height,
    overflow: "hidden",
    borderRadius: "16px",
  } as const;

  if (count === 1) {
    return {
      ...baseGrid,
      gridTemplateColumns: "1fr",
      gridTemplateRows: "1fr",
    };
  }

  if (count === 2) {
    return {
      ...baseGrid,
      gridTemplateColumns: "1fr 1fr",
      gridTemplateRows: "1fr",
    };
  }

  if (count === 3) {
    return {
      ...baseGrid,
      gridTemplateColumns: "2fr 1fr",
      gridTemplateRows: "1fr 1fr",
      "& > :first-of-type": { gridRow: "1 / span 2" },
    };
  }

  if (count === 4) {
    return {
      ...baseGrid,
      gridTemplateColumns: "1fr 1fr",
      gridTemplateRows: "1fr 1fr",
    };
  }

  return {
    ...baseGrid,
    gridTemplateColumns: "1fr 1fr", // 2 cột
    gridTemplateRows: "repeat(3, 1fr)", // 3 hàng
    "& > :nth-of-type(1)": { gridColumn: "1", gridRow: "1 / 2" },
    "& > :nth-of-type(2)": { gridColumn: "1", gridRow: "2 / 3" },
    "& > :nth-of-type(3)": { gridColumn: "2", gridRow: "1 / 2" },
    "& > :nth-of-type(4)": { gridColumn: "2", gridRow: "2 / 3" },
    "& > :nth-of-type(5)": { gridColumn: "2", gridRow: "3 / 4" },
  };
});

const ImageWrapper = styled(Box)({
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  borderRadius: "12px",
});

const StyledImage = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center",
  display: "block",
});

const Overlay = styled(Box)({
  position: "absolute",
  inset: 0,
  background: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const OverlayText = styled("span")({
  color: "#fff",
  fontSize: "28px",
  fontWeight: 600,
});

// For >= 5 images
const Wrapper = styled(Box)<{ height: string }>(({ height }) => ({
  display: "flex",
  width: "100%",
  height,
  gap: "4px",
}));

const Column = styled(Box)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: "6px",
});

const ImageMultiple = styled(Box)({
  position: "relative",
  width: "100%",
  height: `calc((100% - 8px) / 3)`,
});

const OverlayMultiple = styled(Box)({
  position: "absolute",
  inset: 0,
  backgroundColor: "rgba(0, 0, 0, 0.4)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "8px",
});

const defaultData = {
  id: "default",
  name: "Victory moment",
  avatarUrl: "",
  description: "",
  thumbnail: postDefault.src,
};

// const PostImagesGrid = ({ images, isPreview }: { images: string[]; isPreview: boolean }) => {
//   if (!images || images.length === 0) return null;

//   if (images.length >= 5) {
//     const maxImages = 5;
//     const visibleImages = images.slice(0, maxImages);
//     const height = isPreview ? "327px" : "468px";

//     const leftImages = visibleImages.slice(0, 2);
//     const rightImages = visibleImages.slice(2, 5);
//     const extraCount = images.length - maxImages;

//     return (
//       <Wrapper height={height}>
//         <Column>
//           {leftImages.map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               alt=""
//               style={{
//                 width: "100%",
//                 height: `calc((100% - 4px) / 2)`,
//                 objectFit: "cover",
//                 borderRadius: "8px",
//               }}
//             />
//           ))}
//         </Column>

//         <Column>
//           {rightImages.map((img, i) => {
//             const isLast = i === rightImages.length - 1;
//             return (
//               <ImageMultiple key={i}>
//                 <img
//                   src={img}
//                   alt=""
//                   style={{
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                     borderRadius: "8px",
//                   }}
//                 />
//                 {isLast && extraCount > 0 && <OverlayMultiple>+{extraCount}</OverlayMultiple>}
//               </ImageMultiple>
//             );
//           })}
//         </Column>
//       </Wrapper>
//     );
//   }

//   const displayCount = Math.min(images.length, 6);
//   const displayImages = images.slice(0, displayCount);
//   const extraCount = images.length - displayCount;

//   return (
//     <GridWrapper count={displayCount} isPreview={isPreview}>
//       {displayImages.map((src, idx) => {
//         const isLastDisplayed = idx === displayCount - 1 && extraCount > 0;
//         return (
//           <ImageWrapper key={idx}>
//             <StyledImage src={src} alt={`post-img_${idx}`} />
//             {isLastDisplayed && (
//               <Overlay>
//                 <OverlayText>+{extraCount}</OverlayText>
//               </Overlay>
//             )}
//           </ImageWrapper>
//         );
//       })}
//     </GridWrapper>
//   );
// };

const PostImagesGrid = ({ images, isPreview }: { images: string[]; isPreview: boolean }) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const handleOpen = (i: number) => {
    setIndex(i);
    setOpen(true);
  };

  if (images.length >= 5) {
    const maxImages = 5;
    const visibleImages = images.slice(0, maxImages);
    const height = isPreview ? "327px" : "468px";

    const leftImages = visibleImages.slice(0, 2);
    const rightImages = visibleImages.slice(2, 5);
    const extraCount = images.length - maxImages;

    return (
      <>
        <Wrapper height={height}>
          <Column>
            {leftImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => handleOpen(i)}
                style={{
                  cursor: "pointer",
                  width: "100%",
                  height: `calc((100% - 4px) / 2)`,
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            ))}
          </Column>

          <Column>
            {rightImages.map((img, i) => {
              const globalIndex = i + 2;
              const isLast = i === rightImages.length - 1;
              return (
                <ImageMultiple key={i} onClick={() => handleOpen(globalIndex)} sx={{ cursor: "pointer" }}>
                  <img
                    src={img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                  {isLast && extraCount > 0 && <OverlayMultiple>+{extraCount}</OverlayMultiple>}
                </ImageMultiple>
              );
            })}
          </Column>
        </Wrapper>

        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={images.map((src) => ({ src }))}
          styles={{
            container: { background: "#E0E2E5" },
          }}
        />
      </>
    );
  }

  // < 5 image
  const displayCount = Math.min(images.length, 6);
  const displayImages = images.slice(0, displayCount);
  const extraCount = images.length - displayCount;

  return (
    <>
      <GridWrapper count={displayCount} isPreview={isPreview}>
        {displayImages.map((src, idx) => {
          const isLastDisplayed = idx === displayCount - 1 && extraCount > 0;
          return (
            <ImageWrapper key={idx} onClick={() => handleOpen(idx)} style={{ cursor: "pointer" }}>
              <StyledImage src={src} alt={`post-img_${idx}`} />
              {isLastDisplayed && (
                <Overlay>
                  <OverlayText>+{extraCount}</OverlayText>
                </Overlay>
              )}
            </ImageWrapper>
          );
        })}
      </GridWrapper>

      <Lightbox open={open} close={() => setOpen(false)} index={index} slides={images.map((src) => ({ src }))} />
    </>
  );
};

export default function PostItem({
  data,
  isHtml = false,
  isPreview = false,
  hideShare = false,
  isRedirect = false,
  idAuth,
  tagList,
}: IProps) {
  const t = useTranslations("common");
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [show, setShow] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(!data.thumbnail);
  const router = useRouter();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const { requireLogin, GuestDialogProps, profile: guestProfile } = useGuestDialog();
  const [openSingleImage, setOpenSingleImage] = useState(false);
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
            <p className="text-muted fs-small m-0">{isPreview ? t("default_ago") : timeAgo(data.updatedAt ?? "", t)}</p>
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
            // width={800}
            // height={600}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            onClick={() => setOpenSingleImage(true)}
            style={{
              display: data.images && data.images.length !== 1 && data.images.length !== 0 ? "none" : "block",
            }}
          />
        )}
        {data.images && data.images.length !== 1 && data.images.length !== 0 && (
          // <Swiper
          //   spaceBetween={10}
          //   slidesPerView={1}
          //   loop={true}
          //   navigation={true}
          //   pagination={true ? { clickable: true } : false}
          //   modules={[Pagination, Navigation]}
          // >
          //   {data.images.map((item, index) => (
          //     <SwiperSlide key={`slider_${index}`}>
          //       <SwiperImage src={item} alt={`post-img_${index}`} className="br-16" isPreview={isPreview} />
          //     </SwiperSlide>
          //   ))}
          // </Swiper>
          <PostImagesGrid images={data.images} isPreview={isPreview} />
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
              <>
                <div
                  className="data--inline w-fit"
                  dangerouslySetInnerHTML={{ __html: data.description || defaultData.description }}
                  style={{ display: "inline" }}
                />
                <TagList
                  tags={data?.tagAwards?.map((tag) => ({ id: tag.tagId, name: tag.name })) || tagList || []}
                  align="left"
                ></TagList>
              </>
            ) : (
              <>
                <span className="data--content data--inline">{data.description || defaultData.description}</span>
                <TagList
                  tags={data?.tagAwards?.map((tag) => ({ id: tag.tagId, name: tag.name })) || tagList || []}
                  align="left"
                ></TagList>
              </>
            )}
            {/* <TagChips tags={data?.tagAwards?.map((tag) => ({ label: tag.name })) || []} maxVisible={8}></TagChips> */}
            {/* <TagList
              tags={data?.tagAwards?.map((tag) => ({ id: tag.tagId, name: tag.name })) || tagList || []}
              align="left"
            ></TagList> */}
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
            {/* <TagList
              tags={data?.tagAwards?.map((tag) => ({ id: tag.tagId, name: tag.name })) || tagList || []}
              align="left"
            ></TagList> */}
            {(data.description || defaultData.description).length > 200 ? (
              <span
                onClick={() => setShow(true)}
                className="data--content data--inline pointer fw-600"
                style={{ marginLeft: "1px", fontSize: "14px", lineHeight: "24px", fontWeight: 600, color: COLOR_BLACK }}
              >
                {t("see_more")}
              </span>
            ) : (
              <TagList
                tags={data?.tagAwards?.map((tag) => ({ id: tag.tagId, name: tag.name })) || tagList || []}
                align="left"
              ></TagList>
            )}
          </Box>
        )}
      </PostBody>
      {isShareModalOpen && (
        <NxShare
          open={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          title={`${data?.award?.name || "Victory Moment"}`}
          // url={`${process.env.NEXT_PUBLIC_BASE_URL}/corner/${data.award.id}/${data.userId}`}
          url={data.sharingUrl}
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

      <Lightbox
        open={openSingleImage}
        close={() => setOpenSingleImage(false)}
        slides={[{ src: data.thumbnail || postDefault.src }]}
        styles={{
          container: { background: "#E0E2E5" },
        }}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
        }}
      />
    </PostContainer>
  );
}
