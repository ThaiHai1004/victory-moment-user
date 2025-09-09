"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { getAccessToken } from "@/graphql/jwt/storage";
import { styled } from "@mui/material/styles";
import { SessionProvider } from "next-auth/react";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

interface AuthProviderProps {
  children: React.ReactNode;
}

type LayoutContainerProps = {
  notAllowPadding: boolean;
};

const LayoutContainer = styled("div")<LayoutContainerProps>(({ theme, notAllowPadding }) => ({
  [theme.breakpoints.down("sm")]: {
    ...(notAllowPadding ? {} : { paddingBottom: "80px" }),
  },
}));

export function AuthProvider({ children }: AuthProviderProps) {
  const { authenticate } = useAuthenticate();
  const pathname = usePathname();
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

  return <SessionProvider>{children}</SessionProvider>;
}
