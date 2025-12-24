"use client";

import { ApolloAuthConfig } from "@/data-access/client";
import { ApolloClient, NormalizedCacheObject } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { getAccessToken } from "./storage";

const genToken = (token: string): string => `Bearer ${token}`;

const getJwtIdToken = () => {
  const data = getAccessToken();

  if (!data) {
    return Promise.resolve(null);
  }

  return data.access_token ? Promise.resolve(genToken(data.access_token)) : Promise.resolve("");
};

const apolloJwtConfig: ApolloAuthConfig = {
  // getAuthHeaders: () =>
  //   getJwtIdToken().then(
  //     (token) =>
  //       (!token
  //         ? {
  //             platform: "web",
  //           }
  //         : {
  //             platform: "web",
  //             authorization: token,
  //           }) as Record<string, string>,
  //   ),
  createErrorLink: (client: ApolloClient<NormalizedCacheObject>) =>
    onError(({ graphQLErrors, networkError, operation, forward }) => {
      if (graphQLErrors) {
        const tokenData = getAccessToken();

        if (
          graphQLErrors.some(
            (e) =>
              e.message.includes("not found in type: 'query_root'") ||
              e.message.includes("Authentication hook unauthorized this request") ||
              e.message.includes("Invalid response from authorization hook"),
          ) &&
          Boolean(tokenData?.refresh_token)
        ) {
          console.log("onAuthenticated");
          /**
           * the following code gets executed when an auth error has occurred
           * we should refresh the token if possible and return a new auth state
           * If refresh fails, we should log out
           **/

          // if your refresh logic is in graphQL, you must use this mutate function to call it
          // if your refresh logic is a separate RESTful endpoint, use fetch or similar
          // if ((tokenData?.expiry ?? 0) - new Date().getTime() < 60 * 1000) {
          //   return new Observable((observer) => {
          //     void fetch(END_POINT_REFRESH_TOKEN, {
          //       method: "POST",
          //       headers: {
          //         "Content-Type": "application/json",
          //         platform: "web",
          //       },
          //       body: JSON.stringify({ refreshToken: tokenData!.refresh_token! }),
          //     })
          //       .then(async (result) => {
          //         const data = await result.json();
          //         if (data.accessToken) {
          //           if (result.status !== 200) {
          //             throw data.message;
          //           }
          //           if (data.accessToken) {
          //             // Modify the operation context with a new token
          //             const oldHeaders = operation.getContext().headers as Record<string, string>;
          //             operation.setContext({
          //               headers: {
          //                 ...oldHeaders,
          //                 Authorization: genToken(data.accessToken),
          //               },
          //             });
          //             // save the new tokens in storage for next restart
          //             // setCookie(
          //             //   CookiesKey.AccessToken,
          //             //   {
          //             //     access_token: data.accessToken,
          //             //     refresh_token: data.refreshToken,
          //             //     expires_in: data.expiresIn,
          //             //   },
          //             //   {
          //             //     ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
          //             //       ? {
          //             //           httpOnly: true,
          //             //           sameSite: "lax",
          //             //         }
          //             //       : {}),
          //             //     expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          //             //   },
          //             // );

          //             // await setAccessToken({
          //             //   access_token: data.accessToken,
          //             //   refresh_token: data.refreshToken,
          //             //   expires_in: data.expiresIn,
          //             // });

          //             // retry the original operation and bind the handlers to the returned observer
          //             forward(operation).subscribe({
          //               next: observer.next.bind(observer),
          //               error: observer.error.bind(observer),
          //               complete: observer.complete.bind(observer),
          //             });
          //           }

          //           toast.error(data.message);
          //         } else {
          //           console.log("run =======>");
          //           // otherwise, if refresh fails, log clear storage and log out
          //           deleteAccessToken();
          //           void client.clearStore();
          //         }
          //       })
          //       .catch((err) => {
          //         observer.complete();
          //         throw new Error(err);
          //       });
          //   });
          // }

          if (graphQLErrors.some((e) => e.message.includes("not found in type: 'query_root'"))) {
            return forward(operation);
          }

          console.log("refresh token expired");

          // otherwise, if refresh fails, log clear storage and log out
          // deleteAccessToken();
          void client.clearStore();

          // Retry the request, returning the new observable
          return forward(operation);
        }
      }

      // To retry on network errors, we recommend the RetryLink
      // instead of the onError link. This just logs the error.
      if (networkError) {
        console.log(`[Network error]: ${JSON.stringify(networkError)}`);
      }

      return void 0;
    }),
};

export default apolloJwtConfig;
