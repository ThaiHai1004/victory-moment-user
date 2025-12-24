import {
  ApolloClient,
  ApolloError,
  ApolloLink,
  HttpLink,
  InMemoryCache,
  InMemoryCacheConfig,
  NormalizedCacheObject,
  from,
  split,
} from "@apollo/client";
import { RetryLink } from "@apollo/client/link/retry";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { getMainDefinition } from "@apollo/client/utilities";
import { Kind, OperationTypeNode } from "graphql";
import { createClient } from "graphql-ws";

export type ApolloAuthConfig = {
  getAuthHeaders?: () => Promise<Record<string, string>>;
  createErrorLink: (client: ApolloClient<NormalizedCacheObject>) => ApolloLink;
};

export type GraphQLClientOptions = ApolloAuthConfig & {
  url: string;
  headers?: Record<string, string>;
  cacheConfig?: InMemoryCacheConfig;
};

export const getAdminSecretHeaders = (adminSecret: string) => () =>
  Promise.resolve({
    "x-hasura-admin-secret": adminSecret,
  });

export const createGraphQLClient = (clientOptions: GraphQLClientOptions) => {
  const subscriptionURL = clientOptions.url.replace(/^http/, "ws");
  const wsLink = new GraphQLWsLink(
    createClient({
      url: subscriptionURL,
      lazy: true,
      // connectionParams: () =>
      //   clientOptions.getAuthHeaders().then((headers) => ({
      //     headers: {
      //       ...clientOptions.headers,
      //       ...headers,
      //     },
      //   })),
    }),
  );

  const httpLink = new HttpLink({
    uri: "/api/graphql",
    credentials: "include",
    // fetch: async (uri, options) => {
    //   const authHeader = await clientOptions.getAuthHeaders();

    //   return fetch(uri, {
    //     ...options,
    //     headers: omitNullFields({
    //       ...clientOptions.headers,
    //       ...authHeader,
    //       ...options?.headers,
    //     }),
    //   });
    // },
  });

  // The split function takes three parameters:
  //
  // * A function that's called for each operation to execute
  // * The Link to use for an operation if the function returns a "truthy" value
  // * The Link to use for an operation if the function returns a "falsy" value
  const splitLink = split(
    ({ query }) => {
      const definition = getMainDefinition(query);

      return definition.kind === Kind.OPERATION_DEFINITION && definition.operation === OperationTypeNode.SUBSCRIPTION;
    },
    wsLink,
    httpLink,
  );

  const client = new ApolloClient({
    cache: new InMemoryCache(),
  });

  client.setLink(
    from([
      new RetryLink({
        delay: {
          initial: 300,
          max: 5000,
          jitter: true,
        },
        attempts: {
          max: 2,
          retryIf: (error: ApolloError | null) => Boolean(error?.networkError),
        },
      }),
      clientOptions.createErrorLink(client),
      splitLink,
    ]),
  );

  return client;
};
