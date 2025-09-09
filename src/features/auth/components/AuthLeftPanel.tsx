import { styled } from "@mui/material";
import Image from "next/image";
import { LeftPanel } from "../components.style";

export default function AuthLeftPanel() {


  return (
    <LeftPanel>
      <Image src="/images/login-illustration1.svg" alt="Login Illustration" width={600} height={380} />
    </LeftPanel>
  );
}
