import { Notification } from "@/types/notifications/notification";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type NotificationState = {
  notifications: Notification[];
  unreadCount: number;
  shouldReload: boolean;
};

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
  shouldReload: false,
};

export const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<Notification[]>) => {
      state.notifications = action.payload;
    },
    appendNotifications: (state, action: PayloadAction<Notification[]>) => {
      const newNotifications = action.payload.filter(
        (newNoti) => !state.notifications.find((existing) => existing.id === newNoti.id),
      );
      state.notifications = [...state.notifications, ...newNotifications];
    },
    setUnreadCount: (state, action: PayloadAction<number>) => {
      state.unreadCount = action.payload;
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find((n) => n.id === action.payload);
      if (notification && !notification.userReads[0].readAt) {
        notification.userReads[0].readAt = new Date().toISOString();
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    setShouldReloadNotifications: (state, action) => {
      state.shouldReload = action.payload;
    },
  },
});

export const { setNotifications, appendNotifications, setUnreadCount, markAsRead, setShouldReloadNotifications } =
  notificationSlice.actions;
export default notificationSlice.reducer;
