"use client";

import { deleteProfileCookie } from "@/app/actions";
import authSlice from "@/features/auth/authSlice";
import { useNotification } from "@/features/notifications/hooks/useNotification";
import { RootState } from "@/store/store";
import { Notification } from "@/types/notifications/notification";
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FC, MouseEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NotificationIcon from "../icon/NotificationIcon";
import NotificationMenu from "./NotificationMenu";
import ProfileMenu from "./ProfileMenu";
import SearchAppBar from "./SearchAppBar";

import NxDialog from "./NxDialog";
import WarningIcon from "../icon/WarningIcon";

const AppBarHeader = styled(AppBar)(({ theme }) => ({
  background: "#ffff",
  borderBottom: "1px solid #E5E7EB",
  [theme.breakpoints.down("sm")]: {
    // display: "none",
  },
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  [theme.breakpoints.down("sm")]: {
    justifyContent: "space-between",
  },
}));

const MobileBox = styled(Box)(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    alignItems: "center",
  },
}));

const DesktopBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const RightIconsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const PAGE_SIZE = 6;

const Header: FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.authUser.current);

  const [offset, setOffset] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const { data: notificationData } = useNotification({});

  const [isLogoutDialogOpen, setLogoutDialogOpen] = useState(false);

  useEffect(() => {
    if (notificationData?.notification_users) {
      if (offset === 0) {
        setNotifications(notificationData.notification_users);
      } else {
        setNotifications((prev) => [...prev, ...notificationData.notification_users]);
      }
      setHasMore(notificationData.notification_users.length === PAGE_SIZE);
    }
  }, [notificationData, offset]);

  const handleLoadMore = (newOffset: number) => {
    setOffset(newOffset);
  };

  const [profileAnchorEl, setprofileAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState<null | HTMLElement>(null);

  const openProfile = Boolean(profileAnchorEl);
  const openNotification = Boolean(notificationAnchorEl);

  const handleAvatarClick = (event: MouseEvent<HTMLElement>) => {
    setprofileAnchorEl(event.currentTarget);
  };

  const handleNotificationClick = (event: MouseEvent<HTMLElement>) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  const handleProfileMenuClose = () => {
    setprofileAnchorEl(null);
  };

  const handleProfile = () => {
    router.push("/settings/personal");
    handleProfileMenuClose();
  };
  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
    handleProfileMenuClose();
  };

  const handleConfirmLogout = async () => {
    setLogoutDialogOpen(false);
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
    handleProfileMenuClose();
  };

  const handleMobileAvatarClick = () => {
    router.push("/settings/personal");
  };

  return (
    <AppBarHeader position="static" elevation={0}>
      <StyledToolbar>
        <MobileBox>
          <IconButton color="inherit" sx={{ ml: 1 }} onClick={handleMobileAvatarClick}>
            <Avatar src={profile?.avatarUrl ?? "images/avatar-default.png"} />
          </IconButton>
        </MobileBox>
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
        {/* <div style={{ flexGrow: 1 }} /> */}
        <div style={{ flexGrow: 1 }} /> {/* Đẩy SearchAppBar vào giữa */}
        <SearchAppBar />
        <div style={{ flexGrow: 1 }} /> {/* Đẩy các phần tử sang phải */}
        <RightIconsContainer>
          <NotificationIcon
            active={false}
            badgeContent={notifications.length}
            onClick={handleNotificationClick}
          ></NotificationIcon>
          <DesktopBox>
            <IconButton color="inherit" sx={{ ml: 1 }} onClick={handleAvatarClick}>
              <Avatar src={profile?.avatarUrl ?? "images/avatar-default.png"} />
            </IconButton>
          </DesktopBox>
        </RightIconsContainer>

        <NotificationMenu
          anchorEl={notificationAnchorEl}
          open={openNotification}
          onClose={handleNotificationClose}
          notifications={notifications}
          onLoadMore={handleLoadMore}
          hasMore={hasMore}
          limit={5}
          offset={offset}
        />

        <ProfileMenu
          anchorEl={profileAnchorEl}
          open={openProfile}
          onClose={handleProfileMenuClose}
          onProfileClick={handleProfile}
          onLogoutClick={handleLogoutClick}
        />
      </StyledToolbar>
      <NxDialog
        open={isLogoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        onConfim={handleConfirmLogout}
        icon={<WarningIcon active={false} width={100} height={100} />}
        title="Log out"
        confirmText="Log out"
        closeText="Cancel"
      >
        <Typography>Are you sure you want to logout?</Typography>
      </NxDialog>
    </AppBarHeader>
  );
};

export default Header;
