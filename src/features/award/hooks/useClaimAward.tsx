"use client";

import { RootState } from "@/store/store";
import { WatchQueryFetchPolicy } from "@apollo/client";
import { useSelector } from "react-redux";
import { useGetClaimAward } from "./model";
import { GetAwardDetailQuery } from "@/data-access/generated/controller-types";

export type useClaimAwardProps = {
  awardId: string;
  fetchPolicy?: WatchQueryFetchPolicy;
  userId?: string;
  onComplete?: (result: GetAwardDetailQuery) => void;
};

export const useClaimAward = ({
  awardId = "",
  fetchPolicy = "cache-and-network",
  userId = "",
  onComplete,
}: useClaimAwardProps) => {
  const profile = useSelector((state: RootState) => state.authUser.current);

  const { data, refetch, loading } = useGetClaimAward({
    variables: {
      id: awardId || "",
      receiverId: userId ? userId : profile?.id || "",
    },
    fetchPolicy: fetchPolicy,
    onCompleted: (result) => {
      typeof onComplete === "function" && onComplete(result);
    },
  });

  return {
    data,
    refetch,
    loading,
  };
};
