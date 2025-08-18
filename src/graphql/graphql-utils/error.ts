import { ApolloError } from "@apollo/client";
import { get } from "radash";

const ERROR_ACCESS_DENIED = "access-denied";
const ERROR_VALIDATION_FAILED = "validation-failed";

export const getGraphQLErrorCode = (err: Partial<ApolloError>): string => {
  return err.graphQLErrors?.length
    ? get(err.graphQLErrors, "[0].extensions['code']")
    : "";
};

export const isUnauthorizedError = (errs: Partial<ApolloError>): boolean => {
  return (
    Boolean(errs.graphQLErrors?.length) &&
    errs.graphQLErrors!.some(
      (err) =>
        err.extensions?.code === ERROR_ACCESS_DENIED ||
        (err.extensions?.code === ERROR_VALIDATION_FAILED &&
          err.message.includes("not found in type: 'query_root'")),
    )
  );
};

export const getGraphQLErrorMessage = (
  err: Partial<ApolloError>,
  handler: (code: string, message: string, isNetworkError: boolean) => string,
): string => {
  if (err.networkError?.message) {
    // return network connection error
    if (!err.networkError.message && typeof handler === "function") {
      return handler("", "", true);
    }

    return err.networkError.message || "network_error";
  }

  const code = getGraphQLErrorCode(err);
  const message =
    (err.graphQLErrors?.length ? err.graphQLErrors[0].message : err.message) ??
    "unknown";

  if (!code || ["validation-failed", "unexpected"].some((s) => s === code)) {
    return message;
  }

  if (typeof handler === "function") {
    return handler(code, message, false);
  }

  return message;
};
