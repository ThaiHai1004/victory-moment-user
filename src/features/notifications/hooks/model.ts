import {
  CountUnreadNotificationDocument,
  GetNotificationUserDocument,
  MarkNotificationAsReadDocument,
} from "@/data-access/generated/controller-model-operations";
import {
  CountUnreadNotificationQuery,
  CountUnreadNotificationQueryVariables,
  GetNotificationUserQuery,
  GetNotificationUserQueryVariables,
  MarkNotificationAsReadMutation,
  MarkNotificationAsReadMutationVariables,
} from "@/data-access/generated/controller-types";
import * as Apollo from "@apollo/client";

export function useGetNotificationQuery(
  options: Apollo.QueryHookOptions<GetNotificationUserQuery, GetNotificationUserQueryVariables>,
) {
  return Apollo.useQuery<GetNotificationUserQuery, GetNotificationUserQueryVariables>(
    GetNotificationUserDocument,
    options,
  );
}

export function useCountUnreadNotification(
  options: Apollo.QueryHookOptions<CountUnreadNotificationQuery, CountUnreadNotificationQueryVariables>,
) {
  return Apollo.useQuery<CountUnreadNotificationQuery, CountUnreadNotificationQueryVariables>(
    CountUnreadNotificationDocument,
    options,
  );
}

export function useMarkNotificationAsRead(
  options: Apollo.MutationHookOptions<MarkNotificationAsReadMutation, MarkNotificationAsReadMutationVariables>,
) {
  return Apollo.useMutation<MarkNotificationAsReadMutation, MarkNotificationAsReadMutationVariables>(
    MarkNotificationAsReadDocument,
    options,
  );
}