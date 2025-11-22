import { Notification } from "@/types/notifications/notification";
import { CheckCircleOutline, Notifications as NotificationsIcon } from "@mui/icons-material";
import {
  Avatar,
  Box,
  CircularProgress,
  Divider,
  List,
  ListItemAvatar,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { FC, useEffect, useState } from "react";
import TickNotification from "../icon/TickNotification";
import { useMarkNotificationAsRead } from "@/features/notifications/hooks/useMarkNotificationAsRead";
import { markAsRead } from "@/features/notifications/notificationSlice";
import { useDispatch, useSelector } from "react-redux";
import ReadNotificationIcon from "../icon/ReadNotificationIcon";
import UnreadNotificationIcon from "../icon/UnreadNotificationIcon";
import { timeAgo } from "@/utils/formatter";
import { COLOR_BLACK, COLOR_ICON_LAYOUT } from "@/utils/theme";
import { useRouter } from "next/navigation";
import { BProgress } from "@bprogress/core";
import AwarDeletedDialog from "@/features/corner/components/AwarDeletedDialog";
import { RootState } from "@/store/store";

interface NotificationMenuProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  onClose: () => void;
  notifications: Notification[];
  onLoadMore: (offset: number) => void;
  hasMore: boolean;
  limit: number;
  offset: number;
  language?: string;
}

const NotificationMenu: FC<NotificationMenuProps> = ({
  anchorEl,
  open,
  onClose,
  notifications,
  onLoadMore,
  hasMore,
  limit,
  offset,
  language,
}) => {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const dispatch = useDispatch();
  const t = useTranslations("common.notification");
  const tException = useTranslations("common.notification.exception_popup");
  const { markNotificationAsRead } = useMarkNotificationAsRead();
  const router = useRouter();
  const [readNotifications, setReadNotifications] = useState<Set<string>>(new Set());
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [exceptionDialog, setExceptionDialog] = useState<{
    open: boolean;
    type: string | null;
  }>({
    open: false,
    type: null,
  });

  const getExceptionContent = (type: string | null) => {
    switch (type) {
      case "award_corner_not_found":
        return {
          title: tException("award_corner_not_found.title"),
        };
      case "award_not_found":
        return {
          title: tException("award_not_found.title"),
        };
      case "reject_claim_request":
        return {
          title: tException("reject_claim_request.title"),
        };
      default:
        return {
          title: "",
        };
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.userReads[0].readAt) {
      await markNotificationAsRead(notification.id);
      dispatch(markAsRead(notification.id));
    }
    if (notification?.exceptionType) {
      setExceptionDialog({
        open: true,
        type: notification?.exceptionType || null,
      });
      return;
    }
    if (notification.referenceTo === "personal_award" && notification.referenceId) {
      const userId = profile?.id;
      BProgress.start();
      router.push(`/corner/${notification.referenceId}/${userId}`);
    }
    if (notification.referenceTo === "others_corner" && notification.metadata?.userId) {
      BProgress.start();
      router.push(`/corner/${notification.referenceId}/${notification.metadata.userId}`);
    }
    onClose();
  };

  const handleCloseExceptionDialog = () => {
    setExceptionDialog({
      open: false,
      type: null,
    });
    onClose();
  };

  const handleMarkAllAsRead = async () => {
    await markNotificationAsRead();
    notifications.forEach((n) => {
      if (!n.userReads[0].readAt) {
        dispatch(markAsRead(n.id));
      }
    });
  };

  const listRef = React.useRef<HTMLUListElement | null>(null);
  const handleScroll = () => {
    const list = listRef.current;
    if (!list || !hasMore || isLoadingMore) return;
    const { scrollTop, clientHeight, scrollHeight } = list;
    const scrolledToBottom = scrollHeight - scrollTop - clientHeight < 20;
    if (scrolledToBottom) {
      setIsLoadingMore(true);
      onLoadMore(offset + limit);
    }
  };

  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.addEventListener("scroll", handleScroll);
      return () => list.removeEventListener("scroll", handleScroll);
    }
  }, [hasMore, offset]);

  useEffect(() => {
    setIsLoadingMore(false);
  }, [notifications]);

  const exceptionContent = getExceptionContent(exceptionDialog.type);
  return (
    <>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={onClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3,
              width: 400,
              boxShadow: "0px 4px 24px rgba(0,0,0,0.1)",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", p: 2, position: "relative" }}>
          <Box sx={{ width: 24, height: 24 }} />
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, textAlign: "center", fontWeight: "600", fontSize: 20, lineHeight: "28px" }}
          >
            {t("title")}
          </Typography>
          <TickNotification onClick={handleMarkAllAsRead} />
        </Box>
        <Divider />
        <List sx={{ p: 0, maxHeight: 400, overflow: "auto" }} onScroll={handleScroll} ref={listRef}>
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <MenuItem
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                sx={{ gap: 1.5, display: "flex", alignItems: "flex-start" }}
              >
                <ListItemAvatar>
                  {notification?.userReads?.[0]?.readAt || readNotifications.has(notification.id) ? (
                    <ReadNotificationIcon width={48} height={48} />
                  ) : (
                    <UnreadNotificationIcon width={48} height={48} />
                  )}
                </ListItemAvatar>
                <ListItemText
                  secondary={
                    <Box display="flex" flexDirection="column" gap={"2px"}>
                      <Typography color={COLOR_BLACK} sx={{ fontWeight: 400, fontSize: 14, lineHeight: "24px" }}>
                        {language === "vi" ? notification?.title?.vi || "" : notification?.title?.en || ""}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 400,
                          fontSize: "12px",
                          lineHeight: "16px",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                        color={COLOR_ICON_LAYOUT}
                      >
                        {timeAgo(notification.createdAt ?? "", t)}
                      </Typography>
                    </Box>
                  }
                  slotProps={{
                    secondary: {
                      style: { whiteSpace: "normal", wordBreak: "break-word" },
                      component: "div",
                    },
                  }}
                />
              </MenuItem>
            ))
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                py: 6,
                px: 2,
                gap: 2,
              }}
            >
              <Image src="/images/no_notification.png" alt="No notification" width={120} height={120} />
              <Typography variant="body1" color="text.secondary">
                {t("no_notification")}
              </Typography>
            </Box>
          )}
          {isLoadingMore && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                p: 1,
                position: "sticky",
                bottom: 0,
                bgcolor: "background.paper",
              }}
            >
              <CircularProgress size={20} />
            </Box>
          )}
        </List>
      </Menu>

      <AwarDeletedDialog
        open={exceptionDialog.open}
        onClose={handleCloseExceptionDialog}
        title={exceptionContent?.title}
      />
    </>
  );
};

export default NotificationMenu;
