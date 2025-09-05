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
import React, { FC } from "react";

interface Notification {
  id: number;
  message: string;
  time: string;
}

interface NotificationMenuProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  onClose: () => void;
  notifications: Notification[];
}

const NotificationMenu: FC<NotificationMenuProps> = ({ anchorEl, open, onClose, notifications }) => {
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
      <List sx={{ p: 0, maxHeight: 400, overflow: "auto" }}>
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <MenuItem key={notification.id} onClick={onClose}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light" }}>
                  <NotificationsIcon sx={{ color: "white" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={notification.message}
                secondary={notification.time}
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
