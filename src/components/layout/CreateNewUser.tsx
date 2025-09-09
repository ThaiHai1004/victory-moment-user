"use client";

import { AccessToken } from "@/graphql/jwt/storage";
import { styled } from "@mui/material";
import CreateNewUserRightPanel from "./CreateNewUserRightPanel";

export default function CreateNewUser({ accessToken }: { accessToken: AccessToken }) {
  const WrapperLogin = styled("div")(({ theme }) => {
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
        <CreateNewUserRightPanel accessToken={accessToken} />
      </WrapperLogin>
    </div>
  );
}
