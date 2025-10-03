import {
  CreatePostDocument,
  EditPostDocument,
  GetNewsFeedDocument,
  GetPostPaginationDocument,
} from "@/data-access/generated/controller-model-operations";
import {
  CreatePostMutation,
  CreatePostMutationVariables,
  EditPostMutation,
  EditPostMutationVariables,
  GetNewsFeedQuery,
  GetNewsFeedQueryVariables,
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

export function useGetNewsFeedQuery(options: Apollo.QueryHookOptions<GetNewsFeedQuery, GetNewsFeedQueryVariables>) {
  return Apollo.useQuery<GetNewsFeedQuery, GetNewsFeedQueryVariables>(GetNewsFeedDocument, options);
}

export function useEditPostMutation(
  options: Apollo.MutationHookOptions<EditPostMutation, EditPostMutationVariables> & ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<EditPostMutation, EditPostMutationVariables>(EditPostDocument, {
    ...baseOptions,
  });
}
