"use client";

import { deleteProfileCookie } from "@/app/actions";
import authSlice from "@/features/auth/authSlice";
import { RootState } from "@/store/store";
import { AccountCircle, CheckCircleOutline, Notifications as NotificationsIcon } from "@mui/icons-material";
import LogoutIcon from "@mui/icons-material/Logout";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  IconButton,
  List,
  ListItemAvatar,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import NotificationMenu from "./NotificationMenu";
import ProfileMenu from "./ProfileMenu";

const AppBarHeader = styled(AppBar)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.authUser.current);

  const [profileAnchorEl, setprofileAnchorEl] = React.useState<null | HTMLElement>(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = React.useState<null | HTMLElement>(null);

  const openProfile = Boolean(profileAnchorEl);
  const openNotification = Boolean(notificationAnchorEl);

  const handleAvatarClick = (event: React.MouseEvent<HTMLElement>) => {
    setprofileAnchorEl(event.currentTarget);
  };

  const handleNotificationClick = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const notifications = [
    { id: 1, message: "Congratulations! You have claimed the VBSP Club Open 06.2025 award", time: "9 hours ago" },
    {
      id: 2,
      message: "Congratulations! You have successfully verified the Vietnam Ladies Amateur Open...",
      time: "2 weeks ago",
    },
    {
      id: 3,
      message: "The Football League Trophy award has already been claimed by another user",
      time: "1 month ago",
    },
    {
      id: 4,
      message: "The Football League Trophy award has already been claimed by another user",
      time: "1 month ago",
    },
    {
      id: 5,
      message: "The Football League Trophy award has already been claimed by another user",
      time: "1 month ago",
    },
  ];

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  const handleProfileClose = () => {
    setprofileAnchorEl(null);
  };

  const handleProfile = () => {
    console.log("Profile clicked");
    handleProfileClose();
  };

  const handleLogout = async () => {
    console.log("Logout clicked");
    handleProfileClose();
  };

  return (
    <AppBarHeader position="static" color="default" elevation={0}>
      <Toolbar>
        {/* <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Input keyword"
            inputProps={{ "aria-label": "search" }}
          />
        </Search>
        <IconButton
          color="inherit"
          sx={{ ml: 2 }}
          onClick={() => console.log("Menu clicked")}
        >
          <div style={{ width: "24px", height: "24px", background: "#000" }} />{" "}
        </IconButton> */}
        <div style={{ flexGrow: 1 }} /> {/* Đẩy các phần tử sang phải */}
        <IconButton color="inherit" onClick={handleNotificationClick}>
          <Badge badgeContent={9} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <NotificationMenu
          anchorEl={notificationAnchorEl}
          open={openNotification}
          onClose={handleNotificationClose}
          notifications={notifications}
        />
        <IconButton color="inherit" sx={{ ml: 1 }} onClick={handleAvatarClick}>
          <Avatar src={profile?.avatarUrl ?? "images/avatar-default.png"} />
        </IconButton>
        <ProfileMenu
          anchorEl={profileAnchorEl}
          open={openProfile}
          onClose={handleProfileClose}
          onProfileClick={handleProfile}
          onLogoutClick={handleLogout}
        />
        <IconButton
          color="inherit"
          sx={{ ml: 1 }}
          onClick={async () => {
            const handleLocalLogout = async () => {
              dispatch(authSlice.actions.logout());
              await deleteProfileCookie();
              router.push("/login");
            };

            const handleSocialLogout = async () => {
              dispatch(authSlice.actions.logout());
              await deleteProfileCookie();
              await signOut({
                redirect: true,
                callbackUrl: "/login",
              });
            };

            if (profile?.linkedInId || profile?.facebookId || profile?.googleId) {
              await handleSocialLogout();
            } else {
              await handleLocalLogout();
            }
          }}
        >
          <LogoutIcon />
        </IconButton>
      </Toolbar>
    </AppBarHeader>
  );
};

export default Header;
