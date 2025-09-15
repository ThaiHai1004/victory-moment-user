"use client";

import { COLOR_PRIMARY } from "@/utils/theme";
import { ProgressProvider } from "@bprogress/next/app";
import type { ReactNode } from "react";

interface ProgressWrapperProps {
  children: ReactNode;
}

export function ProgressWrapper({ children }: ProgressWrapperProps) {
  return (
    <ProgressProvider height="2px" color={COLOR_PRIMARY} options={{ showSpinner: false }} shallowRouting>
      {children}
    </ProgressProvider>
  );
}
