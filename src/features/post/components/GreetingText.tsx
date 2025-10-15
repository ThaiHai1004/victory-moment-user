import { Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";

const StyledGreeting = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  lineHeight: "44px",
  fontSize: "28px",
  wordBreak: "break-word",
  whiteSpace: "normal",
  display: "flex",
  alignItems: "center",
  color: "#777E90",
  gap: "8px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "24px",
  },
}));

interface GreetingTextProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export default function GreetingText({ children, icon }: GreetingTextProps) {
  console.log("icon", icon);
  return (
    <StyledGreeting variant="h4">
      {children}
      {icon && icon}
    </StyledGreeting>
  );
}
