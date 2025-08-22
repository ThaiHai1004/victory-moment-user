"use client";

import { GetAwardDetailDocument, RequestClaimAwardDocument } from "@/data-access/generated/controller-model-operations";
import {
  GetAwardDetailQuery,
  GetAwardDetailQueryVariables,
  RequestClaimAwardMutation,
  RequestClaimAwardMutationVariables,
} from "@/data-access/generated/controller-types";
import { ApolloHookCustomOptions } from "@/graphql/graphql-utils";
import * as Apollo from "@apollo/client";

export function useGetClaimAward(options: Apollo.QueryHookOptions<GetAwardDetailQuery, GetAwardDetailQueryVariables>) {
  return Apollo.useQuery<GetAwardDetailQuery, GetAwardDetailQueryVariables>(GetAwardDetailDocument, options);
}

export function useRequestClaimAwardMutation(
  options: Apollo.MutationHookOptions<RequestClaimAwardMutation, RequestClaimAwardMutationVariables> &
    ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<RequestClaimAwardMutation, RequestClaimAwardMutationVariables>(RequestClaimAwardDocument, {
    ...baseOptions,
  });
}
