import { getGraphQLErrorMessage } from "@/graphql/graphql-utils/error";
import { ApolloError } from "@apollo/client";
import { useCallback } from "react";

const errorMessageHandler =
  (LL: string) =>
  (code: string, message: string, isNetworkError: boolean): string => {
    if (isNetworkError) {
      return "Lỗi kết nối. Vui lòng kiểm tra đường truyền";
    }

    if (!code) {
      return message;
    }

    return message;
  };

const useError = () => {
  const LL = "";

  const catchError = useCallback(
    (err: Partial<ApolloError>): string | null => {
      return getGraphQLErrorMessage(err, errorMessageHandler(LL));
    },
    [LL],
  );

  const getGQLErrorMessage = useCallback(
    (error: ApolloError): string => getGraphQLErrorMessage(error, errorMessageHandler(LL)),
    [LL],
  );

  return {
    getGraphQLErrorMessage: getGQLErrorMessage,
    catchError,
  };
};

export default useError;
