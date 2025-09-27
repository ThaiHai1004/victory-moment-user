"use client";

import graphqlClient from "@/graphql/graphql-client";
import { ApolloProvider } from "@apollo/client";
import { ReactNode } from "react";
import NotificationManager from "./ProviderOnesignal";

export const ProviderApollo = ({ children }: { children: ReactNode }) => {
  return (
    <ApolloProvider client={graphqlClient}>
      <NotificationManager />
      {children}
    </ApolloProvider>
  );
};
