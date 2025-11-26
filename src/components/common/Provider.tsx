"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { getAccessToken } from "@/graphql/jwt/storage";
import theme from "@/utils/theme";
import { ThemeProvider } from "@mui/material/styles";
import { SessionProvider } from "next-auth/react";
import React, { useEffect } from "react";

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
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
    if (!tokenData?.access_token) {
      return;
    }

    reGetMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SessionProvider>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </SessionProvider>
  );
}
