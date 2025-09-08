import { RootState } from "@/store/store";

import { useSelector } from "react-redux";
import { useGetNotificationQuery } from "./model";

export type useNotificationProps = {
  limit?: number;
  offset?: number;
  order_by?: Array<{ createdAt: "asc" | "desc" }>;
  where?: Record<string, any>;
};

const mockNotifications = Array.from({ length: 20 }, (_, i) => ({
  id: `${i + 1}`,
  status: i < 3 ? "unread" : "read",
  title: `Thông báo số ${i + 1}`,
  subtitle: `Đây là subtitle của thông báo ${i + 1}`,
  image: null,
  content: `Nội dung thông báo mẫu số ${i + 1}`,
  target: "/",
  notificationType: i % 2 === 0 ? "info" : "warning",
  senderId: null,
  referenceId: `ref${i + 1}`,
  referenceTo: "user",
  sendTime: new Date().toISOString(),
  icon: null,
  metadata: null,
}));

export const useNotification = ({
  limit = 5,
  offset = 0,
  order_by = [{ createdAt: "desc" }],
  where = {},
}: useNotificationProps) => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const skip = !profile?.id;
  const { data, loading, error } = useGetNotificationQuery({
    variables: {
      limit,
      offset,
      order_by,
      where: {
        ...where,
        receiverIds: { _contains: [profile?.id] },
      },
    },
    skip,
  });

  return {
    // data: {
    //  notification_users: mockNotifications,
    // },
    data,
    loading,
    error,
  };
};
