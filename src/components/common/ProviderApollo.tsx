"use client";

import graphqlClient from "@/graphql/graphql-client";
import notificationService from "@/shared/notification/notification";
import { NotificationContext } from "@/shared/notification/useNotificationContext";
import { ApolloProvider } from "@apollo/client";
import { ReactNode } from "react";

export const ProviderApollo = ({ children }: { children: ReactNode }) => {
  return (
    <ApolloProvider client={graphqlClient}>
      <NotificationContext
        value={{
          notificationService,
        }}
      >
        {children}
      </NotificationContext>
    </ApolloProvider>
  );
};
