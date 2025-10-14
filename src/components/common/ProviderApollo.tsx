"use client";

import { apolloAuthConfig } from "@/graphql/graphql-client";
import { ApolloProvider } from "@apollo/client";
import { ReactNode, useMemo } from "react";
import NotificationManager from "./ProviderOnesignal";
import { useLocale } from "next-intl";
import { createGraphQLClient } from "@/data-access/client";

export const ProviderApollo = ({ children }: { children: ReactNode }) => {
  const locale = useLocale();
  const graphqlClient = useMemo(
    () =>
      createGraphQLClient({
        url: process.env.NEXT_PUBLIC_CONTROLLER_URL ?? "",
        headers: {
          "X-UA-Device": "Chrome 127",
          "X-OS-Version": "Linux x86_64",
          "X-Version": "dev",
          "content-language": locale,
        },
        cacheConfig: {
          typePolicies: {},
        },
        ...apolloAuthConfig,
      }),
    [locale],
  );

  return (
    <ApolloProvider client={graphqlClient}>
      <NotificationManager />
      {children}
    </ApolloProvider>
  );
};
