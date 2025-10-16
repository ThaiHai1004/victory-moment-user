import { setNotifications, setUnreadCount } from "./notificationSlice";
import { useNotification } from "./hooks/useNotification";
import { AppDispatch } from "@/store/store";
import { useUnreadNotification } from "./hooks/useUnreadNotification";
import { OFFSET, PAGE_SIZE } from "@/utils/constant";

export const fetchAndUpdateNotifications = async (dispatch: AppDispatch) => {
  const { data: notificationData } = useNotification({ offset: OFFSET, limit: PAGE_SIZE });
  const { unreadCount: unreadCountData } = useUnreadNotification();
  dispatch(setNotifications(notificationData?.notification_users || []));
  dispatch(setUnreadCount(unreadCountData));
};
