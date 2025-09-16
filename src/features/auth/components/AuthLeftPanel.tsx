import { styled } from "@mui/material";
import Image from "next/image";

export default function AuthLeftPanel() {
  const LeftPanel = styled("div")(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: "50%",
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  }));

  return (
    <LeftPanel>
      <Image src="/images/login-illustration1.svg" alt="Login Illustration" width={600} height={380} />
    </LeftPanel>
  );
}
