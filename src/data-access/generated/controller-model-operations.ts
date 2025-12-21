/* eslint-disable */
import * as gqlTypes from './controller-types';
import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export const MeFragmentDoc = gql`
    fragment Me on user_profile {
  id
  firstName
  lastName
  displayName
  phoneNumber
  email
  avatarUrl
  settings
  status
  createdAt
  createdBy
  updatedAt
  updatedBy
  settings
  facebookId
  linkedInId
  googleId
  wallpaperUrl
}
    `;
export const GetMeDocument = gql`
    query GetMe {
  user_profile {
    ...Me
  }
}
    ${MeFragmentDoc}`;
export type GetMeQueryResult = Apollo.QueryResult<gqlTypes.GetMeQuery, gqlTypes.GetMeQueryVariables>;
export const GetInfoUserByPkDocument = gql`
    query GetInfoUserByPk($id: uuid!) {
  users_by_pk(id: $id) {
    id
    firstName
    lastName
    displayName
    phoneNumber
    avatarUrl
  }
}
    `;
export type GetInfoUserByPkQueryResult = Apollo.QueryResult<gqlTypes.GetInfoUserByPkQuery, gqlTypes.GetInfoUserByPkQueryVariables>;
export const GetAwardDetailDocument = gql`
    query GetAwardDetail($id: uuid!, $receiverId: uuid!) {
  awards_by_pk(id: $id) {
    id
    name
    imageUrl
    receiverName
    status
    createdAt
    updatedAt
    createdBy
    updatedBy
    fileName
    slug
    createdUser {
      name
    }
    updatedUser {
      name
    }
    awardTags {
      id
      name
      tagId
    }
    receivers(where: {receiverId: {_eq: $receiverId}}) {
      id
      createdAt
      firstClaim
      claimStatusId
      claimStatus {
        id
        name
      }
      receiver {
        displayName
        avatarUrl
      }
      requestStatusId
      requestReup
    }
    order {
      code
      customerName
      year
    }
    posts(where: {userId: {_eq: $receiverId}}) {
      id
      requestModify
      award {
        name
        imageUrl
      }
      userId
      user {
        firstName
        lastName
        displayName
        avatarUrl
      }
      caption
      updatedAt
      media {
        name
        url
        size
        mimeType
      }
    }
  }
}
    `;
export type GetAwardDetailQueryResult = Apollo.QueryResult<gqlTypes.GetAwardDetailQuery, gqlTypes.GetAwardDetailQueryVariables>;
export const GetAwardByPkDocument = gql`
    query GetAwardByPk($id: uuid!) {
  awards_by_pk(id: $id) {
    id
    name
    imageUrl
    receiverName
    status
    createdAt
    updatedAt
    createdBy
    updatedBy
    fileName
    createdUser {
      name
    }
    updatedUser {
      name
    }
    awardTags {
      id
      name
      awardId
    }
    receivers {
      id
      createdAt
      firstClaim
      claimStatusId
      claimStatus {
        id
        name
      }
      receiverId
      receiver {
        displayName
        avatarUrl
      }
    }
    order {
      code
      customerName
      year
    }
    posts {
      id
      award {
        name
        imageUrl
      }
      userId
      user {
        firstName
        lastName
        displayName
        avatarUrl
      }
      caption
      updatedAt
      media {
        name
        url
        size
        mimeType
      }
    }
  }
}
    `;
export type GetAwardByPkQueryResult = Apollo.QueryResult<gqlTypes.GetAwardByPkQuery, gqlTypes.GetAwardByPkQueryVariables>;
export const RequestClaimAwardDocument = gql`
    mutation RequestClaimAward($form: RequestClaimAwardInput!) {
  requestClaimAward(form: $form) {
    message
  }
}
    `;
export type RequestClaimAwardMutationFn = Apollo.MutationFunction<gqlTypes.RequestClaimAwardMutation, gqlTypes.RequestClaimAwardMutationVariables>;
export type RequestClaimAwardMutationResult = Apollo.MutationResult<gqlTypes.RequestClaimAwardMutation>;
export type RequestClaimAwardMutationOptions = Apollo.BaseMutationOptions<gqlTypes.RequestClaimAwardMutation, gqlTypes.RequestClaimAwardMutationVariables>;
export const ClaimAwardDocument = gql`
    mutation ClaimAward($form: ClaimAwardInput!) {
  claimAward(form: $form) {
    message
  }
}
    `;
export type ClaimAwardMutationFn = Apollo.MutationFunction<gqlTypes.ClaimAwardMutation, gqlTypes.ClaimAwardMutationVariables>;
export type ClaimAwardMutationResult = Apollo.MutationResult<gqlTypes.ClaimAwardMutation>;
export type ClaimAwardMutationOptions = Apollo.BaseMutationOptions<gqlTypes.ClaimAwardMutation, gqlTypes.ClaimAwardMutationVariables>;
export const GetAwardDetailForCheckDocument = gql`
    query GetAwardDetailForCheck($id: uuid!) {
  awards_by_pk(id: $id) {
    id
    claimStatusId
  }
}
    `;
export type GetAwardDetailForCheckQueryResult = Apollo.QueryResult<gqlTypes.GetAwardDetailForCheckQuery, gqlTypes.GetAwardDetailForCheckQueryVariables>;
export const SearchAwardDocument = gql`
    query SearchAward($where: awards_bool_exp!, $orderBy: [awards_order_by!], $limit: Int, $offset: Int) {
  awards(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {
    id
    name
    imageUrl
    receiverName
    status
    createdAt
    updatedAt
    createdBy
    updatedBy
    fileName
    createdUser {
      name
    }
    updatedUser {
      name
    }
    receivers {
      receiverId
      createdAt
      claimStatusId
      claimStatus {
        id
        name
      }
      receiver {
        displayName
      }
    }
    order {
      code
      customerName
      year
    }
    awardTags {
      id
      name
      awardId
    }
  }
}
    `;
export type SearchAwardQueryResult = Apollo.QueryResult<gqlTypes.SearchAwardQuery, gqlTypes.SearchAwardQueryVariables>;
export const GenerateAiStoryDocument = gql`
    mutation GenerateAIStory($form: GenerateAIStoryInput!) {
  generateAIStory(form: $form) {
    content
  }
}
    `;
export type GenerateAiStoryMutationFn = Apollo.MutationFunction<gqlTypes.GenerateAiStoryMutation, gqlTypes.GenerateAiStoryMutationVariables>;
export type GenerateAiStoryMutationResult = Apollo.MutationResult<gqlTypes.GenerateAiStoryMutation>;
export type GenerateAiStoryMutationOptions = Apollo.BaseMutationOptions<gqlTypes.GenerateAiStoryMutation, gqlTypes.GenerateAiStoryMutationVariables>;
export const GetPersonalAwardDocument = gql`
    query GetPersonalAward($where: awards_bool_exp!, $orderBy: [awards_order_by!], $receiverId: uuid!, $limit: Int, $offset: Int) {
  awards(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {
    id
    name
    imageUrl
    receiverName
    status
    createdAt
    updatedAt
    createdBy
    updatedBy
    fileName
    imageHeight
    imageWidth
    createdUser {
      name
    }
    updatedUser {
      name
    }
    receivers(where: {receiverId: {_eq: $receiverId}}) {
      createdAt
      claimStatusId
      claimStatus {
        id
        name
      }
      receiver {
        avatarUrl
        displayName
      }
    }
    order {
      code
      customerName
      year
    }
  }
}
    `;
export type GetPersonalAwardQueryResult = Apollo.QueryResult<gqlTypes.GetPersonalAwardQuery, gqlTypes.GetPersonalAwardQueryVariables>;
export const RemoveAwardFromCornerDocument = gql`
    mutation RemoveAwardFromCorner($form: RemoveAwardFromCornerInput!) {
  removeAwardFromCorner(form: $form) {
    message
  }
}
    `;
export type RemoveAwardFromCornerMutationFn = Apollo.MutationFunction<gqlTypes.RemoveAwardFromCornerMutation, gqlTypes.RemoveAwardFromCornerMutationVariables>;
export type RemoveAwardFromCornerMutationResult = Apollo.MutationResult<gqlTypes.RemoveAwardFromCornerMutation>;
export type RemoveAwardFromCornerMutationOptions = Apollo.BaseMutationOptions<gqlTypes.RemoveAwardFromCornerMutation, gqlTypes.RemoveAwardFromCornerMutationVariables>;
export const GetNotificationUserDocument = gql`
    query GetNotificationUser($where: notification_users_bool_exp!, $orderBy: [notification_users_order_by!], $limit: Int, $offset: Int) {
  notification_users(
    where: $where
    order_by: $orderBy
    limit: $limit
    offset: $offset
  ) {
    id
    createdAt
    updatedAt
    createdBy
    updatedBy
    status
    title
    subtitle
    content
    referenceId
    referenceTo
    exceptionType
    metadata
    userReads {
      userId
      readAt
    }
  }
  notification_users_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export type GetNotificationUserQueryResult = Apollo.QueryResult<gqlTypes.GetNotificationUserQuery, gqlTypes.GetNotificationUserQueryVariables>;
export const CountUnreadNotificationDocument = gql`
    query CountUnreadNotification($where: notification_user_reads_bool_exp!) {
  notification_user_reads_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export type CountUnreadNotificationQueryResult = Apollo.QueryResult<gqlTypes.CountUnreadNotificationQuery, gqlTypes.CountUnreadNotificationQueryVariables>;
export const MarkNotificationAsReadDocument = gql`
    mutation MarkNotificationAsRead($where: notification_user_reads_bool_exp!, $set: notification_user_reads_set_input) {
  update_notification_user_reads(where: $where, _set: $set) {
    affected_rows
  }
}
    `;
export type MarkNotificationAsReadMutationFn = Apollo.MutationFunction<gqlTypes.MarkNotificationAsReadMutation, gqlTypes.MarkNotificationAsReadMutationVariables>;
export type MarkNotificationAsReadMutationResult = Apollo.MutationResult<gqlTypes.MarkNotificationAsReadMutation>;
export type MarkNotificationAsReadMutationOptions = Apollo.BaseMutationOptions<gqlTypes.MarkNotificationAsReadMutation, gqlTypes.MarkNotificationAsReadMutationVariables>;
export const CreatePostDocument = gql`
    mutation CreatePost($form: CreatePostInput!) {
  createPost(form: $form) {
    message
  }
}
    `;
export type CreatePostMutationFn = Apollo.MutationFunction<gqlTypes.CreatePostMutation, gqlTypes.CreatePostMutationVariables>;
export type CreatePostMutationResult = Apollo.MutationResult<gqlTypes.CreatePostMutation>;
export type CreatePostMutationOptions = Apollo.BaseMutationOptions<gqlTypes.CreatePostMutation, gqlTypes.CreatePostMutationVariables>;
export const GetPostPaginationDocument = gql`
    query GetPostPagination($where: posts_bool_exp!, $order_by: [posts_order_by!], $offset: Int, $limit: Int) {
  posts(where: $where, order_by: $order_by, offset: $offset, limit: $limit) {
    id
    awardId
    award {
      id
      name
      imageUrl
    }
    userId
    user {
      firstName
      lastName
      displayName
      avatarUrl
    }
    caption
    updatedAt
    media {
      name
      url
      size
      mimeType
    }
  }
  posts_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export type GetPostPaginationQueryResult = Apollo.QueryResult<gqlTypes.GetPostPaginationQuery, gqlTypes.GetPostPaginationQueryVariables>;
export const GetNewsFeedDocument = gql`
    query GetNewsFeed($form: FilterNewFeed!) {
  getNewsFeed(form: $form) {
    id
    userId
    displayName
    avatarUrl
    caption
    privacyId
    privacy
    media {
      name
      url
      mimeType
      size
    }
    awardId
    awardName
    awardImageUrl
    createdAt
    duration
    sharingUrl
    award {
      id
      awardTags {
        id
        tagId
        name
      }
    }
  }
}
    `;
export type GetNewsFeedQueryResult = Apollo.QueryResult<gqlTypes.GetNewsFeedQuery, gqlTypes.GetNewsFeedQueryVariables>;
export const ParseAwardSlugDocument = gql`
    query ParseAwardSlug($form: GetAwardFromSlugInput!) {
  getAwardFromSlug(form: $form) {
    awardId
    receiverId
    awardDeleted
    receiverDeleted
  }
}
    `;
export type ParseAwardSlugQueryResult = Apollo.QueryResult<gqlTypes.ParseAwardSlugQuery, gqlTypes.ParseAwardSlugQueryVariables>;
export const EditPostDocument = gql`
    mutation EditPost($form: EditPostInput!) {
  editPost(form: $form) {
    message
  }
}
    `;
export type EditPostMutationFn = Apollo.MutationFunction<gqlTypes.EditPostMutation, gqlTypes.EditPostMutationVariables>;
export type EditPostMutationResult = Apollo.MutationResult<gqlTypes.EditPostMutation>;
export type EditPostMutationOptions = Apollo.BaseMutationOptions<gqlTypes.EditPostMutation, gqlTypes.EditPostMutationVariables>;
export const GetTagListDocument = gql`
    query GetTagList($order_by: [tags_order_by!]!) {
  tags(order_by: $order_by) {
    id
    name
  }
}
    `;
export type GetTagListQueryResult = Apollo.QueryResult<gqlTypes.GetTagListQuery, gqlTypes.GetTagListQueryVariables>;
export const UpsertAwardTagDocument = gql`
    mutation upsertAwardTag($form: UpsertUserAwardTagInput!) {
  upsertUserAwardTag(form: $form) {
    message
  }
}
    `;
export type UpsertAwardTagMutationFn = Apollo.MutationFunction<gqlTypes.UpsertAwardTagMutation, gqlTypes.UpsertAwardTagMutationVariables>;
export type UpsertAwardTagMutationResult = Apollo.MutationResult<gqlTypes.UpsertAwardTagMutation>;
export type UpsertAwardTagMutationOptions = Apollo.BaseMutationOptions<gqlTypes.UpsertAwardTagMutation, gqlTypes.UpsertAwardTagMutationVariables>;
export const GetConfigurationDocument = gql`
    query GetConfiguration {
  configurations {
    key
    name
    value
  }
}
    `;
export type GetConfigurationQueryResult = Apollo.QueryResult<gqlTypes.GetConfigurationQuery, gqlTypes.GetConfigurationQueryVariables>;
export const UpdateMeDocument = gql`
    mutation UpdateMe($form: UpdateMeInput!) {
  updateMe(form: $form) {
    message
  }
}
    `;
export type UpdateMeMutationFn = Apollo.MutationFunction<gqlTypes.UpdateMeMutation, gqlTypes.UpdateMeMutationVariables>;
export type UpdateMeMutationResult = Apollo.MutationResult<gqlTypes.UpdateMeMutation>;
export type UpdateMeMutationOptions = Apollo.BaseMutationOptions<gqlTypes.UpdateMeMutation, gqlTypes.UpdateMeMutationVariables>;
export const GeneratedSignedUrlDocument = gql`
    mutation GeneratedSignedUrl($data: SignedURLInput!) {
  generateSignedUrl(form: $data) {
    urls {
      download
      upload
      object
    }
  }
}
    `;
export type GeneratedSignedUrlMutationFn = Apollo.MutationFunction<gqlTypes.GeneratedSignedUrlMutation, gqlTypes.GeneratedSignedUrlMutationVariables>;
export type GeneratedSignedUrlMutationResult = Apollo.MutationResult<gqlTypes.GeneratedSignedUrlMutation>;
export type GeneratedSignedUrlMutationOptions = Apollo.BaseMutationOptions<gqlTypes.GeneratedSignedUrlMutation, gqlTypes.GeneratedSignedUrlMutationVariables>;
export const DeletePersonalUserDocument = gql`
    mutation DeletePersonalUser($form: DeleteUserInput!) {
  actionDeleteUser(form: $form) {
    message
  }
}
    `;
export type DeletePersonalUserMutationFn = Apollo.MutationFunction<gqlTypes.DeletePersonalUserMutation, gqlTypes.DeletePersonalUserMutationVariables>;
export type DeletePersonalUserMutationResult = Apollo.MutationResult<gqlTypes.DeletePersonalUserMutation>;
export type DeletePersonalUserMutationOptions = Apollo.BaseMutationOptions<gqlTypes.DeletePersonalUserMutation, gqlTypes.DeletePersonalUserMutationVariables>;
export const DeleteMeDocument = gql`
    mutation DeleteMe {
  deleteMe {
    message
  }
}
    `;
export type DeleteMeMutationFn = Apollo.MutationFunction<gqlTypes.DeleteMeMutation, gqlTypes.DeleteMeMutationVariables>;
export type DeleteMeMutationResult = Apollo.MutationResult<gqlTypes.DeleteMeMutation>;
export type DeleteMeMutationOptions = Apollo.BaseMutationOptions<gqlTypes.DeleteMeMutation, gqlTypes.DeleteMeMutationVariables>;