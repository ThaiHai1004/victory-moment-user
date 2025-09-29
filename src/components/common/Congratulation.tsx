"use client";
import { Box, styled, useTheme } from "@mui/material";
import Lottie from "lottie-react";
import congratulation from "./congratulation-lottie.json";

const StyledBox = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
});


const Congratulation = ({ size = 50 }) => {
  const theme = useTheme();
  return (
    <StyledBox>
      <Lottie
        animationData={congratulation}
        style={{
          width: size,
          height: size,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
    </StyledBox>
  );
};

export default Congratulation;
