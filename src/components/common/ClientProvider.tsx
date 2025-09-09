"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./Provider";
import { ProviderApollo } from "./ProviderApollo";
import { ProviderStore } from "./ProviderStore";

export default function ClientProviders({
  children,
  preloadedState,
  locale,
}: {
  children: React.ReactNode;
  preloadedState: any;
  locale: string;
}) {
  return (
    <ProviderStore preloadedState={preloadedState}>
      <ProviderApollo>
        <AuthProvider>
          <ToastContainer />
        </AuthProvider>
      </ProviderApollo>
    </ProviderStore>
  );
}
