import {
  CreatePostDocument,
  EditPostDocument,
  GetNewsFeedDocument,
  GetPostPaginationDocument,
  GetTagListDocument,
  UpsertAwardTagDocument,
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
  GetTagListQuery,
  GetTagListQueryVariables,
  UpsertAwardTagMutation,
  UpsertAwardTagMutationVariables,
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

export function useGetTagListQuery(options: Apollo.QueryHookOptions<GetTagListQuery, GetTagListQueryVariables>) {
  return Apollo.useQuery<GetTagListQuery, GetTagListQueryVariables>(GetTagListDocument, options);
}

export function useUpsertAwardTagMutation(
  options: Apollo.MutationHookOptions<UpsertAwardTagMutation, UpsertAwardTagMutationVariables> &
    ApolloHookCustomOptions = {},
) {
  const { disableWriteCache, update, ...baseOptions } = options;

  return Apollo.useMutation<UpsertAwardTagMutation, UpsertAwardTagMutationVariables>(UpsertAwardTagDocument, {
    ...baseOptions,
  });
}
