import { Box, styled, Typography } from "@mui/material";
import Image from "next/image";

export default function AuthLeftPanel() {


  
  const LeftPanel = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: "50%",
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  }));

  return (
    <LeftPanel>
      {/* <Typography variant="h4" fontWeight="bold" gutterBottom color="#ffffff">
        Welcome to Victory Moments
      </Typography>
      <Typography variant="body1" mb={4}>
        Save and share your victory moments
      </Typography> */}
      <Image
        src="/images/login-illustration1.svg"
        alt="Login Illustration"
        width={600}
        height={380}
      />
    </LeftPanel>
  );
}
