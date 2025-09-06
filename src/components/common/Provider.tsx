"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { getAccessToken } from "@/graphql/jwt/storage";
import { SessionProvider } from "next-auth/react";
import React, { useEffect } from "react";
import { styled } from "@mui/material/styles";

interface AuthProviderProps {
  children: React.ReactNode;
}

const LayoutContainer = styled("div")(({ theme }) => ({
  // height: "calc(100vh -)",
  [theme.breakpoints.down("sm")]: {
    paddingBottom: "80px",
  },
  // "@media (max-width:390px)": {
  //   paddingBottom: "100px",
  // },
}));

export function AuthProvider({ children }: AuthProviderProps) {
  const { authenticate } = useAuthenticate();
  const tokenData = getAccessToken();

  const reGetMe = async () => {
    const profile = await authenticate();
    await setProfileCookieOnServer(profile);
  };

  useEffect(() => {
    if (!tokenData) {
      return;
    }
    reGetMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SessionProvider>
      <LayoutContainer
        className="check"
        sx={{
          "@media (max-width:390px)": {
            paddingBottom: "100px",
          },
        }}
      >
        {children}
      </LayoutContainer>
    </SessionProvider>
  );
}
