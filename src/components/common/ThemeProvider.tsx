"use client";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";

const cache = createCache({ key: "mui", prepend: true });

export function ThemeProviders({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={cache}>
      <CssBaseline />
      {children}
    </CacheProvider>
  );
}
