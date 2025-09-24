import { Box, keyframes, useMediaQuery, useTheme } from "@mui/material";
import Lottie from "lottie-react";
import tropy from "./trophy.json";

const rotateAnimation = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Loading = ({ size = 50 }) => {
  const loaderSize = size / 10; // --s variable equivalent
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    // <Box
    //   sx={{
    //     display: "flex",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     width: "100%",
    //     height: "100%",
    //   }}
    // >
    //   <Box
    //     sx={{
    //       width: `${size}px`,
    //       height: `${size}px`,
    //       display: "grid",
    //       borderRadius: "50%",
    //       WebkitMask: `radial-gradient(50% 50%, transparent calc(99% - ${loaderSize * 2}px), black calc(101% - ${
    //         loaderSize * 2
    //       }px))`,
    //       mask: `radial-gradient(50% 50%, transparent calc(99% - ${loaderSize * 2}px), black calc(101% - ${
    //         loaderSize * 2
    //       }px))`,
    //       animation: `${rotateAnimation} 4s linear infinite`,
    //       "&::before": {
    //         content: '""',
    //         background: `conic-gradient(from 25deg, #f8a201 25%, #fa2402 0 50%, #fdb3b0 0 75%, #02dde1 0)`,
    //         WebkitMask: [
    //           `repeating-conic-gradient(transparent 0 25deg, black 23% 25%)`,
    //           `radial-gradient(${loaderSize}px at ${loaderSize}px 50%, black 97%, transparent) left / calc(100% - ${
    //             loaderSize * 2
    //           }px) 100% repeat-x`,
    //           `radial-gradient(${loaderSize}px at 50% ${loaderSize}px, black 97%, transparent) top / 100% calc(100% - ${
    //             loaderSize * 2
    //           }px) repeat-y`,
    //         ].join(", "),
    //         mask: [
    //           `repeating-conic-gradient(transparent 0 25deg, black 23% 25%)`,
    //           `radial-gradient(${loaderSize}px at ${loaderSize}px 50%, black 97%, transparent) left / calc(100% - ${
    //             loaderSize * 2
    //           }px) 100% repeat-x`,
    //           `radial-gradient(${loaderSize}px at 50% ${loaderSize}px, black 97%, transparent) top / 100% calc(100% - ${
    //             loaderSize * 2
    //           }px) repeat-y`,
    //         ].join(", "),
    //       },
    //     }}
    //   />
    // </Box>
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
      }}
    >
      <Lottie
        animationData={tropy}
        style={{
          width: isMobile ? 80 : 140,
          height: isMobile ? 80 : 140,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
    </Box>
  );
};

export default Loading;
