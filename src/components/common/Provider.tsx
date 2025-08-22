"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { SessionProvider } from "next-auth/react";
import React, { useEffect } from "react";

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { authenticate } = useAuthenticate();

  const reGetMe = async () => {
    const profile = await authenticate();
    await setProfileCookieOnServer(profile);
  };

  useEffect(() => {
    reGetMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <SessionProvider>{children}</SessionProvider>;
}
