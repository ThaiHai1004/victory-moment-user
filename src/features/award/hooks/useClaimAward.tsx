"use client";

import { RootState } from "@/store/store";
import { WatchQueryFetchPolicy } from "@apollo/client";
import { useSelector } from "react-redux";
import { useGetClaimAward } from "./model";

export type useClaimAwardProps = {
  awardId: string;
  fetchPolicy?: WatchQueryFetchPolicy;
};

export const useClaimAward = ({ awardId = "", fetchPolicy = "cache-and-network" }: useClaimAwardProps) => {
  const profile = useSelector((state: RootState) => state.authUser.current);

  const { data, refetch, loading } = useGetClaimAward({
    variables: {
      id: awardId || "",
      receiverId: profile?.id || "",
    },
    fetchPolicy: fetchPolicy,
  });

  return {
    data,
    refetch,
    loading,
  };
};
