/* eslint-disable */
import * as gqlTypes from './controller-types';
import { gql } from '@apollo/client';
export const MeFragmentCustomDoc = gql`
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