"use client";

import { useNotification } from "@/features/notifications/hooks/useNotification";
import { RootState } from "@/store/store";
import { Notification } from "@/types/notifications/notification";
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { usePathname, useRouter } from "next/navigation";
import { FC, MouseEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NotificationIcon from "../icon/NotificationIcon";
import NotificationMenu from "./NotificationMenu";
import ProfileMenu from "./ProfileMenu";
import SearchAppBar from "./SearchAppBar";

import { useGuestDialog } from "@/hooks/useGuestDialog";
import { LANGUAGE_PATH, NOTIFICATION_PATH, OFFSET, PAGE_SIZE, POLICY_PATH, SETTINGS_PATH } from "@/utils/constant";
import { handleLogout } from "@/utils/logout";
import { BProgress } from "@bprogress/core";
import { useTranslations } from "next-intl";
import AvatarGuest from "../icon/AvatarGuest";
import NoteIcon from "../icon/NoteIcon";
import SearchEditIcon from "../icon/SearchEditIcon";
import WarningIcon from "../icon/WarningIcon";
import NxDialog from "./NxDialog";
import { useUnreadNotification } from "@/features/notifications/hooks/useUnreadNotification";
import {
  appendNotifications,
  setNotifications,
  setShouldReloadNotifications,
  setUnreadCount,
} from "@/features/notifications/notificationSlice";
import LogoVM from "../icon/LogoVM";

const AppBarHeader = styled(AppBar)(({ theme }) => ({
  background: "#ffff",
  borderBottom: "1px solid #EBEDF0",
  [theme.breakpoints.down("sm")]: {
    // display: "none",
    borderBottom: "none",
  },
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: theme.zIndex.appBar,
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  // width: "100wh !important",
  width: "calc(100vw - 240px) !important",
  marginLeft: "240px",
  padding: "0 16px",
  boxSizing: "border-box",
  [theme.breakpoints.down("md")]: {
    justifyContent: "space-between",
    padding: "0 24px",
    marginLeft: 0,
    width: "100vw !important",
  },
}));

const MobileBox = styled(Box)(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("md")]: {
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
  gap: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1.5),
  },
}));

const SearchContainer = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  display: "flex",
  justifyContent: "center",
  [theme.breakpoints.down("sm")]: {
    flexGrow: 0,
    marginRight: theme.spacing(0.5),
  },
}));
const MobileSearchIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: "transparent",
  borderRadius: "50%",
  padding: "6px",
  width: "40px",
  height: "40px",
  border: "1px solid #E0E2E5",
  "&:hover": {
    backgroundColor: "#EEEEEE",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

const StyledNotificationBox = styled(Box)(({ theme }) => ({
  width: 40,
  height: 40,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #E0E2E5",
  boxSizing: "border-box",
  borderRadius: "50%",
}));

const Header: FC = () => {
  const tConfirmLogout = useTranslations("common.confirm_logout");
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const dispatch = useDispatch();
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [offset, setOffset] = useState(OFFSET);
  const { notifications } = useSelector((state: RootState) => state.notification);
  const { unreadCount } = useSelector((state: RootState) => state.notification);
  const shouldReload = useSelector((state: RootState) => state.notification.shouldReload);
  const [hasMore, setHasMore] = useState(true);
  const { data: notificationData, refetch: refetchNotifications } = useNotification({ offset, limit: PAGE_SIZE });
  const { unreadCount: unreadCountData } = useUnreadNotification();

  const [isLogoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const pathname = usePathname();
  const shouldHideSearch =
    pathname === SETTINGS_PATH ||
    pathname === LANGUAGE_PATH ||
    pathname === NOTIFICATION_PATH ||
    pathname === POLICY_PATH;

  useEffect(() => {
    if (notificationData?.notification_users) {
      const newNotifications = notificationData.notification_users;
      if (offset === 0) {
        dispatch(setNotifications(newNotifications));
      } else {
        dispatch(appendNotifications(newNotifications));
      }
      setHasMore(newNotifications.length === PAGE_SIZE);
    }
  }, [notificationData, offset, dispatch]);

  useEffect(() => {
    if (unreadCountData !== undefined) {
      dispatch(setUnreadCount(unreadCountData));
    }
  }, [unreadCountData, dispatch]);

  useEffect(() => {
    if (shouldReload) {
      setOffset(OFFSET);
      if (refetchNotifications) {
        refetchNotifications();
      }
      dispatch(setShouldReloadNotifications(false));
    }
  }, [shouldReload, dispatch, refetchNotifications]);

  const handleLoadMore = (newOffset: number) => {
    if (hasMore) {
      setOffset(newOffset);
    }
  };

  const [profileAnchorEl, setprofileAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState<null | HTMLElement>(null);

  const openProfile = Boolean(profileAnchorEl);
  const openNotification = Boolean(notificationAnchorEl);

  const { requireLogin, GuestDialogProps, profile: guestProfile } = useGuestDialog();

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
    BProgress.start();
    router.push(SETTINGS_PATH);
    handleProfileMenuClose();
  };
  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
    handleProfileMenuClose();
  };

  const handleConfirmLogout = async () => {
    setLogoutDialogOpen(false);
    await handleLogout({
      dispatch,
      router,
      profile,
      handleProfileMenuClose,
    });
  };

  const handleMobileAvatarClick = () => {
    BProgress.start();
    router.push(SETTINGS_PATH);
  };
  const handleMobileSearchClick = () => {
    setShowMobileSearch(true);
  };

  return (
    <AppBarHeader position="static" elevation={0}>
      <StyledToolbar disableGutters>
        <MobileBox>
          <LogoVM width={40} height={40} />
        </MobileBox>

        {!shouldHideSearch && (
          <Box
            sx={{
              width: "40%",
              display: { xs: "none", sm: "none", md: "flex" },
              justifyContent: "center",
              position: "absolute",
              left: "50%",
              transform: "translateX(calc(-50% - 7px))",
            }}
          >
            <SearchAppBar isMobileView={false} />
          </Box>
        )}

        <RightIconsContainer>
          <MobileSearchIconButton onClick={handleMobileSearchClick}>
            <SearchEditIcon sx={{ fontSize: "24px" }} />
          </MobileSearchIconButton>
          <StyledNotificationBox
            onClick={(e) => {
              const event = { ...e };
              requireLogin(() => handleNotificationClick(event));
            }}
          >
            <NotificationIcon active={false} badgeContent={unreadCount} sx={{ fontSize: "18px" }} />
          </StyledNotificationBox>

          <MobileBox>
            <IconButton color="inherit" onClick={() => requireLogin(() => handleMobileAvatarClick())} sx={{ p: 0 }}>
              <Avatar
                src={profile?.avatarUrl ?? "images/avatar-default.svg"}
                sx={{
                  width: 40,
                  height: 40,
                }}
              />
            </IconButton>
          </MobileBox>

          <DesktopBox>
            <IconButton
              color="inherit"
              sx={{ p: 0 }}
              onClick={(e) => {
                const event = { ...e };
                requireLogin(() => handleAvatarClick(event));
              }}
            >
              {profile ? (
                <Avatar src={profile.avatarUrl ?? "images/avatar-default.svg"} />
              ) : (
                <AvatarGuest width={40} height={40} />
              )}
            </IconButton>
          </DesktopBox>
        </RightIconsContainer>

        <SearchAppBar
          showFullScreenSearch={showMobileSearch}
          onCloseFullScreen={() => setShowMobileSearch(false)}
          isMobileView={true}
        />

        <NotificationMenu
          anchorEl={notificationAnchorEl}
          open={openNotification}
          onClose={handleNotificationClose}
          notifications={notifications}
          onLoadMore={handleLoadMore}
          hasMore={hasMore}
          limit={5}
          offset={offset}
          language={profile?.settings?.language}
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
        onConfirm={handleConfirmLogout}
        icon={<WarningIcon active={false} width={80} height={80} />}
        title={tConfirmLogout("title")}
        confirmText={tConfirmLogout("logout")}
        closeText={tConfirmLogout("cancel")}
      >
        <Typography>{tConfirmLogout("description")}</Typography>
      </NxDialog>
      <NxDialog
        {...GuestDialogProps}
        icon={<NoteIcon active={false} width={50} height={50} />}
        title={tGuestLogin("title")}
        confirmText={tGuestLogin("confirmText")}
        closeText={tGuestLogin("closeText")}
      >
        <Typography>{tGuestLogin("description")}</Typography>
      </NxDialog>
    </AppBarHeader>
  );
};

export default Header;
