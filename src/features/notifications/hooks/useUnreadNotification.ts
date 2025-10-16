import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { useCountUnreadNotification } from "./model";

export const useUnreadNotification = () => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const skip = !profile?.id;

  const { data, loading, error } = useCountUnreadNotification({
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

  return {
    data,
    loading,
    error,
    unreadCount: data?.notification_user_reads_aggregate?.aggregate?.count || 0,
  };
};
