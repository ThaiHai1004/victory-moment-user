import {
  DeleteMeDocument,
  DeletePersonalUserDocument,
  GeneratedSignedUrlDocument,
  GetConfigurationDocument,
  UpdateMeDocument,
} from "@/data-access/generated/controller-model-operations";
import {
  DeleteMeMutation,
  DeleteMeMutationVariables,
  DeletePersonalUserMutation,
  DeletePersonalUserMutationVariables,
  GeneratedSignedUrlMutation,
  GeneratedSignedUrlMutationVariables,
  GetConfigurationQuery,
  GetConfigurationQueryVariables,
  UpdateMeMutation,
  UpdateMeMutationVariables,
} from "@/data-access/generated/controller-types";
import * as Apollo from "@apollo/client";
import { ApolloHookCustomOptions } from "@/graphql/graphql-utils";

export function useUpdateMeMutation(
  options: Apollo.MutationHookOptions<UpdateMeMutation, UpdateMeMutationVariables> & ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<UpdateMeMutation, UpdateMeMutationVariables>(UpdateMeDocument, {
    ...baseOptions,
  });
}

export function useGeneratedSignedUrlMutation(
  options: Apollo.MutationHookOptions<GeneratedSignedUrlMutation, GeneratedSignedUrlMutationVariables> &
    ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<GeneratedSignedUrlMutation, GeneratedSignedUrlMutationVariables>(
    GeneratedSignedUrlDocument,
    {
      ...baseOptions,
    },
  );
}
export function useGetConfigurationQuery(
  options: Apollo.QueryHookOptions<GetConfigurationQuery, GetConfigurationQueryVariables>,
) {
  return Apollo.useQuery<GetConfigurationQuery, GetConfigurationQueryVariables>(GetConfigurationDocument, options);
}

export function useDeletePersonalUserMutation(
  options: Apollo.MutationHookOptions<DeletePersonalUserMutation, DeletePersonalUserMutationVariables> &
    ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<DeletePersonalUserMutation, DeletePersonalUserMutationVariables>(
    DeletePersonalUserDocument,
    {
      ...baseOptions,
    },
  );
}

export function useDeleteMeMutation(
  options: Apollo.MutationHookOptions<DeleteMeMutation, DeleteMeMutationVariables> & ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<DeleteMeMutation, DeleteMeMutationVariables>(DeleteMeDocument, {
    ...baseOptions,
  });
}
