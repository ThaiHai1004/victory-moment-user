import { Notification } from "@/types/notifications/notification";
import { CheckCircleOutline, Notifications as NotificationsIcon } from "@mui/icons-material";
import {
  Avatar,
  Badge,
  Box,
  Divider,
  IconButton,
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

interface NotificationMenuProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  onClose: () => void;
  notifications: Notification[];
  onLoadMore: (offset: number) => void;
  hasMore: boolean;
  limit: number;
  offset: number;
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
}) => {
  const t = useTranslations("common.notification");

  const listRef = React.useRef<HTMLUListElement | null>(null);
  const handleScroll = () => {
    const list = listRef.current;
    if (!list || !hasMore) return;
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 20) {
      onLoadMore(offset + limit);
    }
  };


  return (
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
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: "center" }}>
          {t("title")}
        </Typography>
        {/* <IconButton size="small" sx={{ position: "absolute", right: 16 }}>
          <CheckCircleOutline />
        </IconButton> */}
        <TickNotification active={false} /> 
      </Box>
      <Divider />
      <List sx={{ p: 0, maxHeight: 400, overflow: "auto" }} onScroll={handleScroll} ref={listRef}>
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <MenuItem key={notification.id} onClick={onClose}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light" }}>
                  <NotificationsIcon sx={{ color: "white" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={notification.title}
                secondary={
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {notification.subtitle}
                    </Typography>
                    <Typography variant="caption" color="text.disabled">
                      {new Date(notification.sendTime).toLocaleString()}
                    </Typography>
                  </>
                }
                slotProps={{
                  primary: {
                    style: { whiteSpace: "normal" },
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
      </List>
    </Menu>
  );
};

export default NotificationMenu;
