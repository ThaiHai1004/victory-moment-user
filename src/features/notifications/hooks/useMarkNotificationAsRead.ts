import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { useMarkNotificationAsRead as useMarkNotificationAsReadMutation } from "./model";

export const useMarkNotificationAsRead = () => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [markAsRead] = useMarkNotificationAsReadMutation({});

  const markNotificationAsRead = async (notificationId: string) => {
    if (!profile?.id) return;

    try {
      await markAsRead({
        variables: {
          where: {
            notificationId: { _eq: notificationId },
            userId: { _eq: profile.id }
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