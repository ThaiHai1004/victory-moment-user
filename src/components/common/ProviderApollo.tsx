'use client';

import React, { ReactNode } from 'react';
import { ApolloProvider } from '@apollo/client';
import graphqlClient from '@/graphql/graphql-client';

export const ProviderApollo = ({ children }: { children: ReactNode }) => {
  return <ApolloProvider client={graphqlClient}>{children}</ApolloProvider>;
};
