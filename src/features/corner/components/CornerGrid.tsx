// "use client";

// import * as React from "react";
// import Box from "@mui/material/Box";
// import Masonry from "@mui/lab/Masonry";
// import { styled } from "@mui/material/styles";
// import Image from "next/image";
// import CalenderIcon from "../../../../public/icons/calender_corner.svg";
// import { Awards } from "@/data-access/generated/controller-types";
// import { FormatDateTime } from "@/utils/formatter";
// import { useRouter } from "next/navigation";

// type IProps = {
//   data: Awards[];
// };

// const CornerGridBox = styled("div")(({ theme }) => ({
//   width: "100%",
//   minHeight: "830px",
// }));

// export default function CornerGrid({ data }: IProps) {
//   const router = useRouter();

//   const colCount = React.useMemo(() => {
//     const length = data.length;
//     if (length <= 3) return 1;
//     if (length >= 4 && length <= 8) return 2;
//     if (length > 8) return 3;
//     return 2;
//   }, [data.length]);

//   const handleDetail = (id: string) => {
//     router.push(`/corner/${id}`);
//   };

//   return (
//     <CornerGridBox>
//       <Masonry columns={colCount} spacing={2}>
//         {data.map((item, index) => (
//           <div
//             key={index}
//             onClick={() => {
//               handleDetail(item.id);
//             }}
//           >
//             <img
//               srcSet={`${item.imageUrl}?w=162&auto=format&dpr=2 2x`}
//               src={`${item.imageUrl}?w=162&auto=format`}
//               alt={item.id}
//               loading="lazy"
//               style={{
//                 borderRadius: 12,
//                 display: "block",
//                 width: "100%",
//                 border: "1px solid #F4F5F6",
//               }}
//             />
//             <p className="m-0 pt-10 pointer">{item.name}</p>
//             <Box sx={{ display: "flex", alignItems: "center", mt: 0.7, cursor: "pointer" }}>
//               <Image src={CalenderIcon.src} width={15} height={15} alt="calender-icon" />
//               <p className="m-0 text-muted pl-6">
//                 {item.receivers && item.receivers[0] && item.receivers[0].createdAt
//                   ? FormatDateTime(item.receivers[0].createdAt)
//                   : "--"}
//               </p>
//             </Box>
//           </div>
//         ))}
//       </Masonry>
//     </CornerGridBox>
//   );
// }

"use client";

import { Awards } from "@/data-access/generated/controller-types";
import { capitalizeWords, FormatDateTime, textSliceLimit } from "@/utils/formatter";
import { COLOR_BLACK } from "@/utils/theme";
import Masonry from "@mui/lab/Masonry";
import { Tooltip, useMediaQuery } from "@mui/material";
import Box from "@mui/material/Box";
import { styled, useTheme } from "@mui/material/styles";
import Image from "next/image";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import CalenderIcon from "../../../../public/icons/calender_corner.svg";
import { BProgress } from "@bprogress/core";
import ClaimedIcon from "@/components/icon/ClaimedIcon";
import UnClaimedIcon from "@/components/icon/UnClaimedIcon";
import { useLocale } from "next-intl";
import { ClaimStatus } from "@/types/models/claim";
import { PREVIOUS_PAGE } from "@/utils/constant";

type IProps = {
  data: Awards[];
  idUser?: string;
};

const PAGE_HEIGHT = "calc(100vh - 64px - 130px)";
const PAGE_HEIGHT_MOBILE = "calc((100vh - 64px - 130px) / 2)";
const CAPTION_HEIGHT_PX = 72;

const CornerGridBox = styled("div")(({ theme }) => ({
  width: "100%",
  marginLeft: "-10px",
  marginRight: "-10px",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
  },
  "@media (max-width:390px)": {
    width: "-webkit-fill-available",
  },
}));

export default function CornerGrid({ data, idUser = "" }: IProps) {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const length = data.length;
  const currentLocale = useLocale();

  const handleDetail = (id: string) => {
    if (idUser) {
      BProgress.start();
      sessionStorage.setItem(PREVIOUS_PAGE, window.location.pathname);
      router.push(`/corner/${id}/${idUser}`);
    } else {
      BProgress.start();
      sessionStorage.setItem(PREVIOUS_PAGE, window.location.pathname);
      router.push(`/corner/${id}`);
    }
  };

  const getClaimStatus = (item: Awards) => {
    const isVi = currentLocale === "vi" ? true : false;

    return isVi ? item?.receivers?.[0]?.claimStatus?.name?.vi : item?.receivers?.[0]?.claimStatus?.name?.en;
  };

  const renderCardWithBackground = (item: Awards, extraOverlay?: string | null, isContain?: boolean) => (
    <Box
      key={item.id}
      onClick={() => handleDetail(item.id)}
      sx={{
        cursor: "pointer",
        borderRadius: 2,
        borderBottom: "1px solid #F4F5F6",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        height: "100%", // card cao bằng cell
        boxSizing: "border-box",
        backgroundColor: "transparent",
      }}
    >
      <Box
        sx={{
          ...(isContain
            ? {
                aspectRatio: `${item.imageWidth} / ${item.imageHeight}`,
              }
            : {
                height: `calc(100% - ${CAPTION_HEIGHT_PX}px)`,
              }),
          width: "100%",
          backgroundImage: `url(${item.imageUrl || ""})`,
          backgroundSize: isContain ? "contain" : "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderRadius: "16px",
          backgroundColor: "#f1f4f7ff",
        }}
        role="img"
        aria-label={item.name || "image"}
      >
        {extraOverlay && (
          <Box
            sx={{
              position: "relative",
              height: "100%",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0,0,0,0.35)",
              color: "white",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {extraOverlay}
          </Box>
        )}
      </Box>

      <Box
        sx={{
          height: `${CAPTION_HEIGHT_PX}px`,
          boxSizing: "border-box",
          py: 1.25,
          backgroundColor: "background.paper",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 0.5,
        }}
      >
        <p
          className="m-0 pt-10 pointer fs-medium"
          style={{
            fontWeight: 400,
            color: COLOR_BLACK,
            lineHeight: "24px",
            margin: 0,
            ...(isMobile ? { marginTop: "20px" } : {}),
          }}
        >
          {capitalizeWords(textSliceLimit(item.name, 50, false))}
        </p>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Image src={CalenderIcon.src} width={15} height={15} alt="calender-icon" />
          <p className="m-0 text-muted fs-small" style={{ margin: 0 }}>
            {item.receivers?.[0]?.createdAt ? FormatDateTime(item.receivers[0].createdAt) : "--"}
          </p>
        </Box>
      </Box>
    </Box>
  );

  // ========== CASE 1: 1 - 3 images => 1 column x 3 rows (fit PAGE_HEIGHT)
  // if (length <= 3) {
  //   if (isMobile) {
  //     const cells = Array.from({ length }).map((_, i) => {
  //       const item = data[i];
  //       if (!item) return null;
  //       return renderCardWithBackground(item, "", true);
  //     });

  //     return (
  //       <CornerGridBox sx={{ marginLeft: "0px", marginRight: "0px", marginBottom: "54px !important" }}>
  //         <Box
  //           sx={{
  //             height: PAGE_HEIGHT_MOBILE,
  //             display: "grid",
  //             gridTemplateColumns: "repeat(2, 1fr)", // 2 cột
  //             gridAutoRows: "1fr",
  //             gap: 2,
  //             overflow: "hidden",
  //             justifyItems: "center", // căn giữa khi chỉ có 1 item
  //             alignItems: "stretch",
  //           }}
  //         >
  //           {length === 1 ? <Box sx={{ gridColumn: "span 1", width: "100%" }}>{cells[0]}</Box> : cells}
  //         </Box>
  //       </CornerGridBox>
  //     );
  //   }

  //   const cells = Array.from({ length: 3 }).map((_, i) => {
  //     const item = data[i];
  //     if (!item) {
  //       return (
  //         <Box key={`empty-${i}`}></Box>
  //         // <Box
  //         //   key={`empty-${i}`}
  //         //   sx={{
  //         //     borderRadius: 2,
  //         //     border: "1px dashed #eee",
  //         //     height: "100%",
  //         //     backgroundColor: "#fafafa",
  //         //   }}
  //         // />
  //       );
  //     }
  //     return renderCardWithBackground(item);
  //   });

  //   return (
  //     <CornerGridBox sx={{ marginLeft: "0px", marginRight: "0px" }}>
  //       <Box
  //         sx={{
  //           height: PAGE_HEIGHT,
  //           display: "grid",
  //           gridTemplateColumns: "1fr",
  //           gridTemplateRows: "repeat(3, 1fr)", // chia đều thành 3 hàng
  //           gap: 2,
  //           overflow: "hidden", // khóa overflow để không scroll page
  //         }}
  //       >
  //         {cells}
  //       </Box>
  //     </CornerGridBox>
  //   );
  // }

  if (length <= 3) {
    const colCount = React.useMemo(() => {
      return isMobile ? 2 : 3;
    }, [length]);

    return (
      <CornerGridBox>
        <Masonry columns={colCount} spacing={isMobile ? 2 : 2.5} sx={{ margin: "0px" }}>
          {data.map((item) => (
            <div key={item.id} onClick={() => handleDetail(item.id)} style={{ cursor: "pointer" }}>
              <Box sx={{ padding: "16px", backgroundColor: "#f1f4f7ff", borderRadius: "16px" }}>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: `${item.imageWidth} / ${item.imageHeight}`,
                  }}
                >
                  <Image
                    src={item.imageUrl || ""}
                    alt={item.id}
                    fill
                    sizes="100vw"
                    width={0}
                    height={0}
                    style={{
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
              </Box>

              <p
                className="m-0 pt-10 pointer fs-medium"
                style={{ fontWeight: 400, color: COLOR_BLACK, lineHeight: "24px" }}
              >
                {capitalizeWords(item.name)}
              </p>
              <Box sx={{ display: "flex", alignItems: "center", mt: 0.7 }}>
                <Image src={CalenderIcon.src} width={15} height={15} alt="calender-icon" />
                <p className="m-0 text-muted pl-6 fs-small" style={{ fontWeight: 400, marginRight: "4px" }}>
                  {item.receivers?.[0]?.createdAt ? FormatDateTime(item.receivers[0].createdAt) : "--"}
                </p>
                <Tooltip title={getClaimStatus(item)} placement="top">
                  {item?.receivers?.[0]?.claimStatusId === ClaimStatus.Verified ? (
                    <Image src="/icons/claimed.svg" width={20} height={20} alt="claimed-icon" />
                  ) : (
                    <Image src="/icons/unclaimed.svg" width={20} height={20} alt="unclaimed-icon" />
                  )}
                </Tooltip>
              </Box>
            </div>
          ))}
        </Masonry>
      </CornerGridBox>
    );
  }

  // ========== CASE 2: 4 - 5 images => 2 rows x 2 cols (fit PAGE_HEIGHT) ==========
  if (length >= 4 && length <= 5) {
    // const firstFour = data.slice(0, 4);
    // const extraCount = length - 4;

    // return (
    //   <CornerGridBox sx={{ marginLeft: "0px", marginRight: "0px" }}>
    //     <Box
    //       sx={{
    //         height: PAGE_HEIGHT,
    //         display: "grid",
    //         gridTemplateColumns: "repeat(2, 1fr)",
    //         gridTemplateRows: "repeat(2, 1fr)",
    //         gap: 2,
    //         overflow: "hidden",
    //         mt: 2,
    //       }}
    //     >
    //       {firstFour.map((item, idx) => {
    //         const isLast = idx === 3 && extraCount > 0;
    //         return renderCardWithBackground(item, isLast ? `+${extraCount}` : null);
    //       })}
    //     </Box>
    //   </CornerGridBox>
    // );
    const colCount = isMobile ? 2 : 3;

    return (
      <CornerGridBox>
        <Masonry columns={colCount} spacing={isMobile ? 2 : 2.5} sx={{ margin: "0px" }}>
          {data.map((item) => (
            <div key={item.id} onClick={() => handleDetail(item.id)} style={{ cursor: "pointer" }}>
              <Box sx={{ padding: "16px", backgroundColor: "#f1f4f7ff", borderRadius: "16px" }}>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: `${item.imageWidth} / ${item.imageHeight}`,
                  }}
                >
                  <Image
                    src={item.imageUrl || ""}
                    alt={item.id}
                    fill
                    sizes="100vw"
                    width={0}
                    height={0}
                    style={{
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
              </Box>

              <Box sx={{ wordBreak: "break-word" }}>
                <p
                  className="m-0 pt-10 pointer fs-medium data--inline w-fit"
                  style={{ fontWeight: 400, color: COLOR_BLACK, lineHeight: "24px" }}
                >
                  {capitalizeWords(item.name)}
                </p>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", mt: 0.7 }}>
                <Image src={CalenderIcon.src} width={15} height={15} alt="calender-icon" />
                <p className="m-0 text-muted pl-6 fs-small" style={{ fontWeight: 400, marginRight: "4px" }}>
                  {item.receivers?.[0]?.createdAt ? FormatDateTime(item.receivers[0].createdAt) : "--"}
                </p>
                <Tooltip title={getClaimStatus(item)} placement="top">
                  {item?.receivers?.[0]?.claimStatusId === ClaimStatus.Verified ? (
                    <Image src="/icons/claimed.svg" width={20} height={20} alt="claimed-icon" />
                  ) : (
                    <Image src="/icons/unclaimed.svg" width={20} height={20} alt="unclaimed-icon" />
                  )}
                </Tooltip>
              </Box>
            </div>
          ))}
        </Masonry>
      </CornerGridBox>
    );
  }

  // ========== CASE 3: >=6 images
  const colCount = React.useMemo(() => {
    return isMobile ? 2 : 3;
  }, [length]);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const resizeObserver = new ResizeObserver(() => {
      setContainerWidth(el.clientWidth);
    });

    resizeObserver.observe(el);
    setContainerWidth(el.clientWidth);

    return () => resizeObserver.disconnect();
  }, []);

  const columnWidth = Math.round(containerWidth / colCount - 52);

  return (
    <CornerGridBox>
      <Masonry ref={containerRef} columns={colCount} spacing={isMobile ? 2 : 2.5} sx={{ margin: "0px" }}>
        {data.map((item) => (
          <div key={item.id} onClick={() => handleDetail(item.id)} style={{ cursor: "pointer" }}>
            <Box sx={{ padding: "16px", backgroundColor: "#f1f4f7ff", borderRadius: "16px" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: `${item.imageWidth} / ${item.imageHeight}`,
                }}
              >
                <Image
                  src={item.imageUrl || ""}
                  alt={item.id}
                  fill
                  sizes="100vw"
                  width={0}
                  height={0}
                  style={{
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
              </div>
            </Box>

            <p
              className="m-0 pt-10 pointer fs-medium"
              style={{ fontWeight: 400, color: COLOR_BLACK, lineHeight: "24px" }}
            >
              {capitalizeWords(item.name)}
            </p>
            <Box sx={{ display: "flex", alignItems: "center", mt: 0.7 }}>
              <Image src={CalenderIcon.src} width={15} height={15} alt="calender-icon" />
              <p className="m-0 text-muted pl-6 fs-small" style={{ fontWeight: 400, marginRight: "4px" }}>
                {item.receivers?.[0]?.createdAt ? FormatDateTime(item.receivers[0].createdAt) : "--"}
              </p>
              <Tooltip title={getClaimStatus(item)} placement="top">
                {item?.receivers?.[0]?.claimStatusId === ClaimStatus.Verified ? (
                  <Image src="/icons/claimed.svg" width={20} height={20} alt="claimed-icon" />
                ) : (
                  <Image src="/icons/unclaimed.svg" width={20} height={20} alt="unclaimed-icon" />
                )}
              </Tooltip>
            </Box>
          </div>
        ))}
      </Masonry>
    </CornerGridBox>
  );
}
