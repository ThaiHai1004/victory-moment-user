"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { getAccessToken } from "@/graphql/jwt/storage";
import { styled } from "@mui/material";
import { SessionProvider } from "next-auth/react";
import React, { useEffect } from "react";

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

export function ClientProvider({ children }: AuthProviderProps) {
  const { authenticate } = useAuthenticate();
  const tokenData = getAccessToken();

  const reGetMe = async () => {
    const res = await fetch("/api/token/check");
    const data = await res.json();
    if (!data?.token?.access_token) {
      return;
    }

    const profile = await authenticate();
    await setProfileCookieOnServer(profile);
  };

  useEffect(() => {
    if (!tokenData || !tokenData?.access_token) {
      return;
    }
    reGetMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SessionProvider>
      <LayoutContainer>{children}</LayoutContainer>
    </SessionProvider>
  );
}
