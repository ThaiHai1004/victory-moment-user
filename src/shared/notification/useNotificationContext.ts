import { createContext, useContext } from "react";
import { NotificationService } from "./types";

export type NotificationState<S = any> = {
  notificationService: NotificationService<S>;
};

const noOpNotificationService: NotificationService<unknown> = {
  name: "noOp",
  client: null,
  init: () => {},
  isSupported: () => false,
  subscribe: () => Promise.reject("NOT_IMPLEMENTED"),
  unsubscribe: () => Promise.reject("NOT_IMPLEMENTED"),
  onMessage: () => () => {},
  sendTags: () => Promise.reject("NOT_IMPLEMENTED"),
  getTags: () => Promise.reject("NOT_IMPLEMENTED"),
  deleteTags: () => Promise.reject("NOT_IMPLEMENTED"),
};

export const NotificationContext = createContext<NotificationState>({
  notificationService: noOpNotificationService,
});

export const useNotificationContext = <S = any>(): NotificationState<S> => {
  return useContext(NotificationContext);
};
