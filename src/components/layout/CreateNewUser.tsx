"use client";

import { AccessToken } from "@/graphql/jwt/storage";
import { Box, styled } from "@mui/material";
import AuthLeftPanel from "../../features/auth/components/AuthLeftPanel";
import CreateNewUserRightPanel from "./CreateNewUserRightPanel";

export default function CreateNewUser({ accessToken }: { accessToken: AccessToken }) {
  const WrapperLogin = styled(Box)(({ theme }) => {
    return {
      display: "flex",
      height: "100vh",
      backgroundColor: "#141718",
      [theme.breakpoints.down("sm")]: {
        backgroundColor: "#ffffff",
      },
    };
  });

  return (
    // Resolve Hydration failed because the initial UI does not match what was rendered on the server
    <div>
      <WrapperLogin>
        {/* <AuthLeftPanel /> */}
        <CreateNewUserRightPanel accessToken={accessToken} />
        {/* <AuthRightPanel /> */}
        {/* <VerificationCode /> */}
      </WrapperLogin>
    </div>
  );
}
