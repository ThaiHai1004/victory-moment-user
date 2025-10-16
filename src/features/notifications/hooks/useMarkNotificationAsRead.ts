import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { useMarkNotificationAsRead as useMarkNotificationAsReadMutation } from "./model";

export const useMarkNotificationAsRead = () => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [markAsRead] = useMarkNotificationAsReadMutation({});

  const markNotificationAsRead = async (notificationId?: string) => {
    if (!profile?.id) return;

    try {
      await markAsRead({
        variables: {
          where: {
            userId: { _eq: profile.id },
            ...(notificationId ? { notificationId: { _eq: notificationId } } : {})
          },
          set: {
            readAt: new Date().toISOString()
          }
        }
      });
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  return { markNotificationAsRead };
};