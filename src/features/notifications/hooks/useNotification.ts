import { RootState } from "@/store/store";

import { useSelector } from "react-redux";
import { useGetNotificationQuery } from "./model";

export type useNotificationProps = {
  limit?: number;
  offset?: number;
  orderBy?: Array<{ createdAt: "asc" | "desc" }>;
  where?: Record<string, any>;
};


export const useNotification = ({
  limit,
  offset,
  orderBy = [{ createdAt: "desc" }],
  where = {},
}: useNotificationProps) => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const skip = !profile?.id;
  const { data, loading, error, refetch } = useGetNotificationQuery({
    variables: {
      limit,
      offset,
      orderBy,
      where: {
        ...where,
        userReads: { userId: { _eq: profile?.id } },
      },
    },
    skip,
  });

  return {
    // data: {
    //  notification_users: mockNotifications,
    // },
    refetch,
    data,
    loading,
    error,
    
  };
};
