"use client";

import { getTokenCookieOnServer } from "@/app/actions";
import BottomBar from "@/components/common/BottomBar";
import Header from "@/components/common/Header";
import NxDialog from "@/components/common/NxDialog";
import Panel from "@/components/common/Panel";
import Sidebar from "@/components/common/SideBar";
import DeleteAccountIcon from "@/components/icon/DeleteAccountIcon";
import NoteIcon from "@/components/icon/NoteIcon";
import NotificationIcon from "@/components/icon/NotificationIcon";
import PolicyIcon from "@/components/icon/PolicyIcon";
import ProfileIcon from "@/components/icon/ProfileIcon";
import TranslateIcon from "@/components/icon/TranslateIcon";
import { useGetConfigurationQuery } from "@/features/settings/hooks/model";
import { AppAccessToken, getAccessToken, setAccessToken } from "@/graphql/jwt/storage";
import { useGuestDialog } from "@/hooks/useGuestDialog";
import {
  ROUTER_MY_CORNER,
  ROUTER_SCAN,
  ROUTER_SETTING_LANGUAGE,
  ROUTER_SETTING_NOTIFICATION,
  ROUTER_SETTING_PERSONAL,
  ROUTER_SETTING_POLICY,
} from "@/types/models/path";
import { COLOR_PRIMARY, COLOR_WHITE } from "@/utils/theme";
import { Box, Button, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

const LayoutContainer = styled("div")(() => ({
  display: "flex",
  height: "100%",
  // paddingBottom: "200px",
}));

type LayoutContentProps = {
  open: boolean;
  isSetting: boolean;
  isHeader: boolean;
  isHiddenBottombar: boolean;
  isSettingsPageOnMobile: boolean;
};

const LayoutContent = styled("div")<LayoutContentProps>(
  ({ theme, open, isSetting, isHeader, isHiddenBottombar, isSettingsPageOnMobile }) => ({
    // display: "flex",
    // "& > div": {
    //   width: "100%",
    //   boxSizing: "border-box",
    //   // ...(isHeader
    //   //   ? {
    //   //       height: "calc(100vh - 65px)",
    //   //     }
    //   //   : {
    //   //       height: "100%",
    //   //     }),
    // },
    // ...(isHiddenBottombar && {
    //   height: "100%",
    // }),
    // paddingBottom: !isHiddenBottombar ? "100px" : 0,
    // height: "100%",
    // overflow: "auto",
    marginTop: isHeader ? "65px" : 0,
    ...(!open && {
      width: "calc(100wh - 240)",
      ...(isSetting
        ? {
            // height: "100%",
            marginLeft: 0,
          }
        : {
            marginLeft: 239,
          }),
    }),
    [theme.breakpoints.down("sm")]: {
      marginLeft: 0,
      marginTop: isHeader && !isSettingsPageOnMobile ? "65px" : 0,
      boxSizing: "border-box",
    },
  }),
);

const PanelContainer = styled("div")(({ theme }) => ({
  display: "block",
  height: "100%",
  borderRight: "1px solid #E5E7EB",
  [theme.breakpoints.down("sm")]: {
    borderTop: "1px solid #E5E7EB",
    marginTop: "64px",
    display: "none",
  },
}));

interface MainContentProps {
  sidebarOpen: boolean;
  open: boolean;
  selectedItem?: string;
  shouldHideHeader?: boolean;
}

const MainContent = styled("main")<MainContentProps>(
  ({ theme, sidebarOpen, open, selectedItem, shouldHideHeader }) => ({
    flexGrow: 1,
    height: "100%",
    // paddingTop: shouldHideHeader ? 0 : "65px",
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    [theme.breakpoints.down("sm")]: {
      marginLeft: 0,
      // paddingTop: shouldHideHeader ? 0 : "55px",
    },
  }),
);

type WrapperProps = {
  notAllowPadding: boolean;
  notAllowMargin: boolean;
};

const Wrapper = styled("div")<WrapperProps>(({ theme, notAllowPadding, notAllowMargin }) => ({
  fontFamily: "Inter !important",
  // height: "100%",
  [theme.breakpoints.down("sm")]: {
    ...(notAllowPadding ? {} : { paddingBottom: "100px" }),
  },
}));

const ButtonScan = styled(Button)(({ theme }) => ({
  position: "fixed",
  bottom: "24px",
  right: "24px",
  transition: "all 0.5s ease",
  zIndex: 1000,
  fontWeight: 600,
  backgroundColor: COLOR_PRIMARY,
  fontSize: "16px",
  color: COLOR_WHITE,
  width: "52px",
  height: "52px",
  borderRadius: "50%",
  textTransform: "none",
  minWidth: "0",
  padding: "14px 24px",
  "&:hover": {
    opacity: 0.7,
    animation: "fade-up 1.5s infinite linear",
  },
  [theme.breakpoints.up("xs")]: {},
}));

export default function MainLayout({ children }: { children: ReactNode }) {
  const t = useTranslations("common.bar");
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | undefined>();
  const [selectedSubItem, setSelectedSubItem] = useState<string | undefined>();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const tokenData = getAccessToken();
  const [isTokenValid, setIsTokenValid] = useState(false);

  const { requireLogin, GuestDialogProps } = useGuestDialog();

  const getCookieOnServer = async () => {
    const cookie = await getTokenCookieOnServer();
    const hasToken = !!localStorage.getItem(AppAccessToken);
    if (cookie?.access_token && !hasToken) {
      setAccessToken(cookie);
    }
  };
  useEffect(() => {
    (async () => {
      const res = await fetch("/api/token/check");
      const data = await res.json();
      if (data?.token?.access_token) {
        setIsTokenValid(true);
      }
    })();
  }, []);
  const config = useGetConfigurationQuery({ skip: !tokenData?.access_token || !isTokenValid });
  useEffect(() => {
    if (config.data?.configurations) {
      localStorage.setItem("configurations", JSON.stringify(config.data.configurations));
    }
  }, [config.data?.configurations]);

  useEffect(() => {
    getCookieOnServer();
  }, []);

  const subMenuItems = [
    {
      id: "settings",
      label: "Setting",
      subItems: [
        {
          id: "personal",
          label: t("personal"),
          icon: <ProfileIcon width={20} height={20}></ProfileIcon>,
          link: ROUTER_SETTING_PERSONAL,
        },
        {
          id: "language",
          label: t("language"),
          icon: <TranslateIcon width={20} height={20}></TranslateIcon>,
          link: ROUTER_SETTING_LANGUAGE,
        },
        {
          id: "terms",
          label: t("terms"),
          icon: <PolicyIcon width={20} height={20}></PolicyIcon>,
          link: ROUTER_SETTING_POLICY,
        },
        {
          id: "notification",
          label: t("notification"),
          icon: <NotificationIcon svgProps={{ iconWidth: 20, iconHeight: 20 }} iconColor="#777E90" />,
          link: ROUTER_SETTING_NOTIFICATION,
        },
        {
          id: "delete_account",
          label: t("delete_account"),
          icon: <DeleteAccountIcon svgProps={{ iconWidth: 20, iconHeight: 20 }} iconColor="#777E90" />,
        },
      ],
    },
  ];

  const handleToggle = (newOpen: boolean) => {
    setOpen(newOpen);

    if (newOpen) {
      setSelectedItem(undefined);
    }
  };

  const handleChangeOpen = (newValue: boolean) => {
    if (!newValue && !open) {
      setSelectedItem(undefined);
    }
  };

  const redirectScan = () => {
    requireLogin(() => {
      router.push(ROUTER_SCAN);
    });
  };

  const hideHeaderPaths = ["/scan", "/corner/", "/c/"];
  const shouldHideHeader = hideHeaderPaths.some((path) => pathname.includes(path));
  const shouldHidenScanButton = pathname.includes("/corner/") && pathname !== "/corner";

  const isSettingsPageOnMobile =
    pathname.includes("/settings/personal") ||
    pathname.includes("/settings/language") ||
    pathname.includes("/settings/policies") ||
    pathname.includes("/settings/notification") ||
    pathname.includes("/search-detail");

  const hideSidebarPaths = ["/settings/personal", "/settings/language", "/settings/policies", "/settings/notification"];

  const shouldHideSidebar = hideSidebarPaths.some((path) => pathname.includes(path));
  const pathHideBottomBar = [
    ROUTER_SCAN,
    ROUTER_SETTING_PERSONAL,
    ROUTER_SETTING_LANGUAGE,
    ROUTER_SETTING_POLICY,
    ROUTER_SETTING_NOTIFICATION,
  ];

  const shouldHideBottomBar = pathHideBottomBar.includes(pathname) || pathname.startsWith(ROUTER_MY_CORNER + "/");

  return (
    <Wrapper
      notAllowPadding={pathname.includes("/award/") || pathname.startsWith(ROUTER_MY_CORNER + "/")}
      notAllowMargin={pathname.includes("/corner/")}
    >
      {/* <LayoutContainer>
        <Box sx={{ display: "flex" }}>
          <Sidebar open={open} onToggle={handleToggle} />
          {shouldHideSidebar ? (
            <PanelContainer>
              <Panel
                selectedItem={selectedItem}
                setSelectedItem={setSelectedItem}
                selectedSubItem={selectedSubItem}
                setSelectedSubItem={setSelectedSubItem}
                menuItems={subMenuItems}
                onToggle={handleChangeOpen}
              />
            </PanelContainer>
          ) : (
            <></>
          )}
        </Box>
        <MainContent sidebarOpen={sidebarOpen} open={open} selectedItem={selectedItem}>
          {!shouldHideHeader && (
            <Box
              sx={{
                display: {
                  xs: isSettingsPageOnMobile ? "none" : "block",
                  sm: "block",
                },
              }}
            >
              <Header />
            </Box>
          )}
          <LayoutContent open={open} isSetting={shouldHideSidebar} isHeader={!shouldHideHeader}>
            {children}
          </LayoutContent>
        </MainContent>
      </LayoutContainer> */}
      <LayoutContainer>
        <Box sx={{ display: "flex" }}>
          <Sidebar open={open} onToggle={handleToggle} />
          {shouldHideSidebar ? (
            <PanelContainer>
              <Panel
                selectedItem={selectedItem}
                setSelectedItem={setSelectedItem}
                selectedSubItem={selectedSubItem}
                setSelectedSubItem={setSelectedSubItem}
                menuItems={subMenuItems}
                onToggle={handleChangeOpen}
              />
            </PanelContainer>
          ) : (
            <></>
          )}
        </Box>
        <MainContent
          sidebarOpen={sidebarOpen}
          open={open}
          selectedItem={selectedItem}
          shouldHideHeader={shouldHideHeader}
        >
          {/* {!shouldHideHeader && <Header />} */}
          {/* <Header /> */}
          {!shouldHideHeader && (
            <Box
              sx={{
                display: {
                  xs: isSettingsPageOnMobile ? "none" : "block",
                  sm: "block",
                },
              }}
            >
              <Header />
            </Box>
          )}
          <Box sx={{ height: "100%" }}>
            <LayoutContent
              open={open}
              isSetting={shouldHideSidebar}
              isHeader={!shouldHideHeader}
              isHiddenBottombar={pathHideBottomBar.includes(pathname)}
              isSettingsPageOnMobile={isSettingsPageOnMobile}
            >
              {children}
            </LayoutContent>
          </Box>
          <Box>{shouldHideBottomBar ? <></> : <BottomBar />}</Box>
        </MainContent>
      </LayoutContainer>
      {!shouldHidenScanButton && (
        <ButtonScan variant="contained" onClick={redirectScan}>
          <Image src="/icons/scan.svg" alt="AI Chatbot" width={28} height={28} />
        </ButtonScan>
      )}
      <NxDialog
        {...GuestDialogProps}
        icon={<NoteIcon active={false} width={50} height={50} />}
        title={tGuestLogin("title")}
        confirmText={tGuestLogin("confirmText")}
        closeText={tGuestLogin("closeText")}
      >
        <Typography>{tGuestLogin("description")}</Typography>
      </NxDialog>
    </Wrapper>
  );
}
