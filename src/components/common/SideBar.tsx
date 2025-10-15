"use client";

import {
  ROUTER_HOME,
  ROUTER_MY_CORNER,
  ROUTER_SCAN,
  ROUTER_SETTING_LANGUAGE,
  ROUTER_SETTING_NOTIFICATION,
  ROUTER_SETTING_PERSONAL,
  ROUTER_SETTING_POLICY,
} from "@/types/models/path";
import { getYearCurrent } from "@/utils/formatter";
import { COLOR_BLACK, COLOR_ICON_LAYOUT, COLOR_PRIMARY, COLOR_PRIMARY_BG, COLOR_WHITE } from "@/utils/theme";
import { BProgress } from "@bprogress/core";
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import HomeIcon from "../icon/HomeIcon";
import MyConnerIcon from "../icon/MyConnerIcon";
import ScanQrIcon from "../icon/ScanQRIcon";
import SettingIcon from "../icon/SettingIcon";
import { useGuestDialog } from "@/hooks/useGuestDialog";
import NxDialog from "./NxDialog";
import WarningIcon from "../icon/WarningIcon";
import NoteIcon from "../icon/NoteIcon";

interface MenuItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  link: string;
  subItems?: MenuItem[];
  activeMatch?: RegExp; // optional để custom rule active
}

// Styled components
const StyledDrawer = styled(Drawer)(({ theme }) => ({
  flexShrink: 0,
  "& .MuiDrawer-paper": {
    width: 60,
    backgroundColor: COLOR_WHITE,
    color: COLOR_BLACK,
    boxSizing: "border-box",
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },
}));

const ExpandedDrawer = styled(StyledDrawer)(({ open }) => ({
  "& .MuiDrawer-paper": {
    width: 240,
  },
}));

const Logo = styled("img", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ open }) => ({
  width: 50,
  marginLeft: open ? "18px" : "2px",
}));

const FooterSidebar = styled("div")(({ theme }) => ({
  color: COLOR_ICON_LAYOUT,
  textAlign: "center",
  paddingBottom: "20px",
  fontSize: "12px",
}));

interface SidebarProps {
  menuItems?: MenuItem[];
  onSelect?: (itemId: string, subItemId?: string) => void;
  open?: boolean;
  onToggle: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelect, onToggle }) => {
  const t = useTranslations("common.bar");
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const { requireLogin, GuestDialogProps, profile: guestProfile } = useGuestDialog();

  const menuItems = useMemo(
    () =>
      [
        {
          id: "home",
          icon: <HomeIcon active={pathname === ROUTER_HOME}/>,
          label: t("home"),
          link: ROUTER_HOME,
        },
        {
          id: "scan-qr",
          icon: <ScanQrIcon active={pathname === ROUTER_SCAN} />,
          label: t("scan_qr"),
          link: ROUTER_SCAN,
        },
        {
          id: "corner",
          icon: <MyConnerIcon active={pathname === ROUTER_MY_CORNER} />,
          label: t("my_corner"),
          link: ROUTER_MY_CORNER,
          activeMatch: /^\/corner(\/(?!someone$)[^/]+)?$/,
        },
        {
          id: "settings",
          icon: <SettingIcon active={pathname.includes("setting")} />,
          label: t("settings"),
          link: "/settings",
          subItems: [
            { id: "personal", label: t("personal"), link: ROUTER_SETTING_PERSONAL },
            { id: "language", label: t("language"), link: ROUTER_SETTING_LANGUAGE },
            { id: "terms", label: t("terms"), link: ROUTER_SETTING_POLICY },
            { id: "notification", label: t("notification"), link: ROUTER_SETTING_NOTIFICATION },
          ],
        },
      ] as Array<Omit<MenuItem, "icon"> & { icon: React.ReactElement<{ active: boolean }> }>,
    [pathname],
  );

  const isActive = (item: MenuItem, pathname: string) => {
    if (item.activeMatch) {
      return item.activeMatch.test(pathname);
    }
    return pathname === item.link || item.subItems?.some((sub) => sub.link === pathname);
  };

  return (
    <>
      <ExpandedDrawer variant="permanent" open={open}>
        <Box
          sx={{
            borderBottom: "1px solid #EBEDF0",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "left",
            paddingLeft: "24px",
          }}
        >
          <Logo src="/images/victory_logo.svg" alt="logo" open={open} />
        </Box>
        <List sx={{ flexGrow: 1, paddingTop: '12px' }}>
          {menuItems.map((item: any) => {
            const active = isActive(item, pathname);

            return (
              <React.Fragment key={item.id}>
                <ListItem disablePadding>
                  <ListItemButton
                    selected={selectedItem === item.id}
                    onClick={() => {
                      if (["scan-qr", "corner", "settings"].includes(item.id)) {
                        requireLogin(() => {
                          if (item.subItems?.length) {
                            BProgress.start();
                            router.push(item.subItems[0].link);
                          } else {
                            BProgress.start();
                            router.push(item.link);
                          }
                        });
                      } else {
                        BProgress.start();
                        router.push(item.link);
                      }
                    }}
                    sx={{
                      mb: 0.6,
                      "&.Mui-selected": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                      },
                      "&.Mui-selected:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                      },
                      justifyContent: open ? "flex-start" : "center",
                      padding: open ? "8px 16px" : "8px 24px",
                      "&:hover": {
                        background: "linear-gradient(90deg,rgba(230, 29, 87, 0) 0%, rgba(230, 29, 87, 0.05) 100%);",
                        color: COLOR_PRIMARY,
                        borderRight: "4px solid #BB2649",
                        span: {     
                          fontWeight: "600",
                        },
                      },
                      ...(active
                        ? {
                            background: "linear-gradient(90deg,rgba(230, 29, 87, 0) 0%, rgba(230, 29, 87, 0.05) 100%);",
                            color: COLOR_PRIMARY,
                            borderRight: "4px solid #BB2649",
                            span: {
                              fontWeight: "600",
                            },
                          }
                        : {
                            color: COLOR_BLACK,
                          }),
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: open ? 36 : 0, justifyContent: "center" }}>
                      {React.cloneElement(item.icon, { active })}
                    </ListItemIcon>
                    <ListItemText
                      sx={{
                        pl: 2,
                        '& .MuiListItemText-primary': {
                          fontSize: '14px'
                        }
                      }}
                    >
                      {item.label}
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
              </React.Fragment>
            );
          })}
        </List>
        {<FooterSidebar>Victory Moments © {getYearCurrent()}</FooterSidebar>}
      </ExpandedDrawer>
      <NxDialog
        {...GuestDialogProps}
        icon={<NoteIcon active={false} width={50} height={50} />}
        title={tGuestLogin("title")}
        confirmText={tGuestLogin("confirmText")}
        closeText={tGuestLogin("closeText")}
      >
        <Typography>{tGuestLogin("description")}</Typography>
      </NxDialog>
    </>
  );
};

export default Sidebar;
