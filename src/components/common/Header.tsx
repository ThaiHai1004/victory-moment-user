"use client";

import { deleteProfileCookie } from "@/app/actions";
import authSlice from "@/features/auth/authSlice";
import { useNotification } from "@/features/notifications/hooks/useNotification";
import { RootState } from "@/store/store";
import { Notification } from "@/types/notifications/notification";
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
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
import SearchEditIcon from "../icon/SearchEditIcon";
import { useTranslations } from "next-intl";
import { handleLogout } from "@/utils/logout";

const AppBarHeader = styled(AppBar)(({ theme }) => ({
  background: "#ffff",
  borderBottom: "1px solid #EBEDF0",
  [theme.breakpoints.down("sm")]: {
    // display: "none",
  },
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  width: "100wh !important",
  [theme.breakpoints.down("sm")]: {
    justifyContent: "space-between",
    padding: "0 16px",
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
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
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
  // backgroundColor: "#F5F5F5",
  borderRadius: "50%",
  padding: "6px",
  minWidth: "32px",
  height: "32px",
  "&:hover": {
    backgroundColor: "#EEEEEE",
  },
  [theme.breakpoints.up("sm")]: {
    display: "none",
  },
}));

const PAGE_SIZE = 6;

const Header: FC = () => {
  const tConfirmLogout = useTranslations("common.confirm_logout");
  const dispatch = useDispatch();
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const [offset, setOffset] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const { data: notificationData } = useNotification({});

  const [isLogoutDialogOpen, setLogoutDialogOpen] = useState(false);

  // useEffect(() => {
  //   if (notificationData?.notification_users) {
  //     if (offset === 0) {
  //       setNotifications(notificationData.notification_users);
  //     } else {
  //       setNotifications((prev) => [...prev, ...notificationData.notification_users]);
  //     }
  //     setHasMore(notificationData.notification_users.length === PAGE_SIZE);
  //   }
  // }, [notificationData, offset]);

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
    // const handleLocalLogout = async () => {
    //   dispatch(authSlice.actions.logout());
    //   await deleteProfileCookie();
    //   router.push("/login");
    // };

    // const handleSocialLogout = async () => {
    //   dispatch(authSlice.actions.logout());
    //   await deleteProfileCookie();
    //   await signOut({
    //     redirect: true,
    //     callbackUrl: "/login",
    //   });
    // };

    // if (profile?.linkedInId || profile?.facebookId || profile?.googleId) {
    //   await handleSocialLogout();
    // } else {
    //   await handleLocalLogout();
    // }
    // handleProfileMenuClose();
    await handleLogout({
      dispatch,
      router,
      profile,
      handleProfileMenuClose,
    });
  };

  const handleMobileAvatarClick = () => {
    router.push("/settings/personal");
  };
  const handleMobileSearchClick = () => {
    setShowMobileSearch(true);
  };

  return (
    <AppBarHeader position="static" elevation={0}>
      <StyledToolbar>
        <MobileBox>
          <IconButton color="inherit" onClick={handleMobileAvatarClick}>
            <Avatar src={profile?.avatarUrl ?? "images/avatar-default.png"} sx={{ width: 32, height: 32 }} />
          </IconButton>
        </MobileBox>

        {/* Search */}
        {/* <SearchContainer>
          <SearchAppBar
            showFullScreenSearch={showMobileSearch}
            onCloseFullScreen={() => setShowMobileSearch(false)}
            openFullScreenSearch={handleMobileSearchClick}
            isMobileView={isMobile}
          />
        </SearchContainer> */}
        <Box
          sx={{
            flexGrow: 1,
            width: "100%",
            display: { xs: "none", sm: "flex" },
            justifyContent: "center",
            marginLeft: "calc(215px + 96px + 24px)",
          }}
        >
          <SearchAppBar isMobileView={false} />
        </Box>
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

        <RightIconsContainer>
          <MobileSearchIconButton
            onClick={handleMobileSearchClick}
            sx={{
              border: "1px solid #E0E2E5",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              padding: 0,
              display: { sm: "none" },
            }}
          >
            <SearchEditIcon sx={{ fontSize: "18px" }} />
          </MobileSearchIconButton>
          <Box
            onClick={handleNotificationClick}
            // sx={{
            //   border: '1px solid #E0E2E5',
            //   borderRadius: '50%',
            //   width: '32px',
            //   height: '32px',
            //   padding: 0
            // }}
          >
            <NotificationIcon active={false} badgeContent={notifications.length} sx={{ fontSize: "18px" }} />
          </Box>

          <DesktopBox>
            <IconButton color="inherit" sx={{ ml: 1 }} onClick={handleAvatarClick}>
              <Avatar src={profile?.avatarUrl ?? "images/avatar-default.png"} />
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
        icon={<WarningIcon active={false} width={80} height={80} />}
        title={tConfirmLogout("title")}
        confirmText={tConfirmLogout("logout")}
        closeText={tConfirmLogout("cancel")}
      >
        <Typography>{tConfirmLogout("description")}</Typography>
      </NxDialog>
    </AppBarHeader>
  );
};

export default Header;
