"use client";

import { createGraphQLClient } from "@/data-access/client";
import apolloJwtConfig from "./jwt/apollo";
import useJWTAuth from "./jwt/useJwtAuth";

export { useJWTAuth as useAuthService };

// export const getAuthHeaders = () =>
//   apolloJwtConfig.getAuthHeaders().then((headers): Record<string, string> => {
//     return headers;
//   });

export const apolloAuthConfig = {
  ...apolloJwtConfig,
  // getAuthHeaders,
};

const graphqlClient = createGraphQLClient({
  url: process.env.NEXT_PUBLIC_CONTROLLER_URL ?? "",
  headers: {
    "X-UA-Device": "Chrome 127",
    "X-OS-Version": "Linux x86_64",
    "X-Version": "dev",
  },
  cacheConfig: {
    typePolicies: {},
  },
  ...apolloAuthConfig,
});

export default graphqlClient;
