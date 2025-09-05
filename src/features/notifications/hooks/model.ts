import {
  GetNotificationUserPaginationDocument,
  GetNotificationUserPaginationQueryResult,
} from "@/data-access/generated/controller-model-operations";
import {
  GetNotificationUserPaginationQuery,
  GetNotificationUserPaginationQueryVariables,
} from "@/data-access/generated/controller-types";
import * as Apollo from "@apollo/client";

export function useGetNotificationQuery(
  options: Apollo.QueryHookOptions<GetNotificationUserPaginationQuery, GetNotificationUserPaginationQueryVariables>,
) {
  return Apollo.useQuery<GetNotificationUserPaginationQuery, GetNotificationUserPaginationQueryVariables>(
    GetNotificationUserPaginationDocument,
    options,
  );
}
