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