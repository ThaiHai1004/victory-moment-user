
import { UpdateMeDocument } from "@/data-access/generated/controller-model-operations";
import { UpdateMeMutation, UpdateMeMutationVariables } from "@/data-access/generated/controller-types";
import { ApolloHookCustomOptions } from "@/graphql/graphql-utils";
import * as Apollo from "@apollo/client";

export function useUpdateMeMutation(
  options: Apollo.MutationHookOptions<UpdateMeMutation, UpdateMeMutationVariables> &
    ApolloHookCustomOptions = {},
) {
  const { ...baseOptions } = options;

  return Apollo.useMutation<UpdateMeMutation, UpdateMeMutationVariables>(UpdateMeDocument, {
    ...baseOptions,
  });
}
