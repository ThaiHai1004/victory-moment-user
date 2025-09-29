"use client";

import {
  ClaimAwardDocument,
  GenerateAiStoryDocument,
  GetAwardByPkDocument,
  GetAwardDetailDocument,
  GetAwardDetailForCheckDocument,
  RequestClaimAwardDocument,
  SearchAwardDocument,
} from "@/data-access/generated/controller-model-operations";
import {
  ClaimAwardMutation,
  ClaimAwardMutationVariables,
  GenerateAiStoryMutation,
  GenerateAiStoryMutationVariables,
  GetAwardByPkQuery,
  GetAwardByPkQueryVariables,
  GetAwardDetailForCheckQuery,
  GetAwardDetailForCheckQueryVariables,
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

export function useGetAwardDetailForCheckLazyQuery(
  options: Apollo.LazyQueryHookOptions<GetAwardDetailForCheckQuery, GetAwardDetailForCheckQueryVariables> &
    ApolloHookCustomOptions = {},
) {
  return Apollo.useLazyQuery<GetAwardDetailForCheckQuery, GetAwardDetailForCheckQueryVariables>(
    GetAwardDetailForCheckDocument,
    options,
  );
}
export function useSearchAwardQuery(options: Apollo.QueryHookOptions<SearchAwardQuery, SearchAwardQueryVariables>) {
  return Apollo.useQuery<SearchAwardQuery, SearchAwardQueryVariables>(SearchAwardDocument, options);
}

export function useClaimAwardMutation(
  options: Apollo.MutationHookOptions<ClaimAwardMutation, ClaimAwardMutationVariables> & ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<ClaimAwardMutation, ClaimAwardMutationVariables>(ClaimAwardDocument, {
    ...baseOptions,
  });
}
export function useGetAwardByPkQuery(options: Apollo.QueryHookOptions<GetAwardByPkQuery, GetAwardByPkQueryVariables>) {
  return Apollo.useQuery<GetAwardByPkQuery, GetAwardByPkQueryVariables>(GetAwardByPkDocument, options);
}

export function useGenerateAIStoryMutation(
  options: Apollo.MutationHookOptions<GenerateAiStoryMutation, GenerateAiStoryMutationVariables> & ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<GenerateAiStoryMutation, GenerateAiStoryMutationVariables>(GenerateAiStoryDocument, {
    ...baseOptions,
  });
}