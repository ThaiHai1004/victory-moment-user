import { CreatePostDocument, GetPostPaginationDocument } from "@/data-access/generated/controller-model-operations";
import {
  CreatePostMutation,
  CreatePostMutationVariables,
  GetPostPaginationQuery,
  GetPostPaginationQueryVariables,
} from "@/data-access/generated/controller-types";
import { ApolloHookCustomOptions } from "@/graphql/graphql-utils";
import * as Apollo from "@apollo/client";

export function useCreatePostMutation(
  options: Apollo.MutationHookOptions<CreatePostMutation, CreatePostMutationVariables> & ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<CreatePostMutation, CreatePostMutationVariables>(CreatePostDocument, {
    ...baseOptions,
  });
}

export function useGetPostPaginationQuery(
  options: Apollo.QueryHookOptions<GetPostPaginationQuery, GetPostPaginationQueryVariables>,
) {
  return Apollo.useQuery<GetPostPaginationQuery, GetPostPaginationQueryVariables>(GetPostPaginationDocument, options);
}
