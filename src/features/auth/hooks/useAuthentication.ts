"use client";

import { GetMeDocument } from "@/data-access/generated/controller-model-operations";
import { GetMeQuery, GetMeQueryVariables, MeFragment } from "@/data-access/generated/controller-types";
import { ApolloError, useApolloClient } from "@apollo/client";
import { useDispatch } from "react-redux";
import authSlice from "../authSlice";
import { AuthUser } from "@/store/types";
import { ACTIVE_STATUS } from "@/types/auth/auth";
import { toast } from "react-toastify";
import { useNotificationContext } from "@/shared/notification/useNotificationContext";

export const useAuthenticate = () => {
  const client = useApolloClient();
  const dispatch = useDispatch();
  const { notificationService } = useNotificationContext();

  const authenticate = async () => {
    try {
      const profile: MeFragment | null = await client
        .query<GetMeQuery, GetMeQueryVariables>({
          query: GetMeDocument,
          variables: {},
          fetchPolicy: "network-only",
        })
        .then((results) => results.data.user_profile[0])
        .catch((e: Partial<ApolloError>) => {
          const message = (e.graphQLErrors?.length ? e.graphQLErrors[0].message : e.message) ?? "unknown";
          toast.error(message);

          return null;
        });

      if (profile?.status !== ACTIVE_STATUS) {
        dispatch(authSlice.actions.logout());

        return;
      }
      dispatch(authSlice.actions.setProfile(profile as AuthUser));
      void notificationService.subscribe(profile.id as string);

      return profile;
    } catch (err) {
      dispatch(authSlice.actions.logout());
      void notificationService.unsubscribe();
      throw err;
    }
  };

  return { authenticate };
};
