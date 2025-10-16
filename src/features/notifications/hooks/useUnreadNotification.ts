import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { useCountUnreadNotification } from "./model";
import { useEffect } from "react";

export const useUnreadNotification = () => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const skip = !profile?.id;
  const shouldReload = useSelector((state: RootState) => state.notification.shouldReload); 

  const { data, loading, error, refetch } = useCountUnreadNotification({
    variables: {
      where: {
        readAt: {
          _is_null: true,
        },
        userId: { _eq: profile?.id },
      },
    },
    skip,
  });

  useEffect(() => {
    if (shouldReload && refetch) {
      refetch();
    }
  }, [shouldReload, refetch]);

  return {
    data,
    loading,
    error,
    unreadCount: data?.notification_user_reads_aggregate?.aggregate?.count || 0,
  };
};
