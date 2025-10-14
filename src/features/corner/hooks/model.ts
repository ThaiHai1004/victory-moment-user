import {
  GetPersonalAwardDocument,
  RemoveAwardFromCornerDocument,
} from "@/data-access/generated/controller-model-operations";
import {
  GetPersonalAwardQuery,
  GetPersonalAwardQueryVariables,
  RemoveAwardFromCornerMutation,
  RemoveAwardFromCornerMutationVariables,
} from "@/data-access/generated/controller-types";
import * as Apollo from "@apollo/client";
import { ApolloHookCustomOptions } from "@/graphql/graphql-utils";

export function useGetPersonalAwardQuery(
  options: Apollo.QueryHookOptions<GetPersonalAwardQuery, GetPersonalAwardQueryVariables>,
) {
  return Apollo.useQuery<GetPersonalAwardQuery, GetPersonalAwardQueryVariables>(GetPersonalAwardDocument, options);
}

export function useRemoveAwardFromCornerMutation(
  options: Apollo.MutationHookOptions<RemoveAwardFromCornerMutation, RemoveAwardFromCornerMutationVariables> &
    ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<RemoveAwardFromCornerMutation, RemoveAwardFromCornerMutationVariables>(
    RemoveAwardFromCornerDocument,
    {
      ...baseOptions,
    },
  );
}
