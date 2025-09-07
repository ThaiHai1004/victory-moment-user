"use client";

import { GetAwardDetailDocument, RequestClaimAwardDocument, SearchAwardDocument } from "@/data-access/generated/controller-model-operations";
import {
  GetAwardDetailQuery,
  GetAwardDetailQueryVariables,
  RequestClaimAwardMutation,
  RequestClaimAwardMutationVariables,
  SearchAwardQuery,
  SearchAwardQueryVariables,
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
export function useSearchAwardQuery(
  options: Apollo.QueryHookOptions<SearchAwardQuery, SearchAwardQueryVariables>,
) {
  return Apollo.useQuery<SearchAwardQuery, SearchAwardQueryVariables>(SearchAwardDocument, options);
}
