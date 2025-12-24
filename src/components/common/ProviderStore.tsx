"use client";

import { makeStore } from "@/store/store";
import { useEffect, useRef } from "react";
import { Provider } from "react-redux";

export function ProviderStore({
  children,
  preloadedState,
  token,
}: {
  children: React.ReactNode;
  preloadedState?: any;
  token?: any;
}) {
  const storeRef = useRef(makeStore(preloadedState));
  useEffect(() => {
    if (token?.access_token) {
      localStorage.setItem("token", JSON.stringify(token.access_token));
    }
  }, [token?.access_token]);
  return <Provider store={storeRef.current}>{children}</Provider>;
}
