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
import Image from "next/image";
import React, { FC, useEffect, useState } from "react";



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
  // const [displayed, setDisplayed] = useState<Notification[]>([]);
  // const [page, setPage] = useState(1);

  const listRef = React.useRef<HTMLUListElement | null>(null);
  const handleScroll = () => {
    console.log("Load more notifications");
    const list = listRef.current;
    if (!list || !hasMore) return;
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 20) {
      onLoadMore(offset + limit);
    }
  };

  // useEffect(() => {
  //   if (open) {
  //     setDisplayed(notifications.slice(0, PAGE_SIZE));
  //     setPage(1);
  //   }
  // }, [open, notifications]);

  // //  scroll 
  // const handleScroll = () => {
  //   const list = listRef.current;
  //   if (!list) return;
  //   if (
  //     list.scrollTop + list.clientHeight >= list.scrollHeight - 20 &&
  //     displayed.length < notifications.length
  //   ) {
  //     console.log("Load more notifications");
      
  //     const nextPage = page + 1;
  //     setDisplayed(notifications.slice(0, nextPage * PAGE_SIZE));
  //     setPage(nextPage);
  //   }
  // };
  console.log("Notifications passed in:", notifications);
  

  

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
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: "center" }}>
          Notifications
        </Typography>
        <IconButton size="small" sx={{ position: "absolute", right: 16 }}>
          <CheckCircleOutline />
        </IconButton>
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
              {/* <ListItemText
                primary={notification.message}
                secondary={notification.time}
                slotProps={{
                  primary: {
                    style: { whiteSpace: "normal" },
                  },
                }}
              /> */}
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
            <Image src="/images/avatar-default.png" alt="No notification" width={120} height={120} />
            <Typography variant="body1" color="text.secondary">
              No notification yet
            </Typography>
          </Box>
        )}
      </List>
    </Menu>
  );
};

export default NotificationMenu;
