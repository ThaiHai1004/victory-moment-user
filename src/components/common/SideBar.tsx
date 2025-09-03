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
import {
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  Home as HomeIcon,
  MoreVert as MoreVertIcon,
  Settings as SettingsIcon,
  Try as TryIcon,
  ArrowBackIosNew as ArrowBackIosNewIcon,
} from "@mui/icons-material";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import {
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";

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
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  },
}));

const ExpandedDrawer = styled(StyledDrawer)(({ open }) => ({
  "& .MuiDrawer-paper": {
    width: open ? 240 : 60,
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
}));

interface MenuItem {
  id: string;
  icon: React.ReactElement;
  label: string;
  link: string;
  subItems?: { id: string; label: string; content?: React.ReactNode; link: string }[];
}

interface SidebarProps {
  menuItems?: MenuItem[];
  onSelect?: (itemId: string, subItemId?: string) => void;
  open?: boolean;
  onToggle: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelect, onToggle }) => {
  const t = useTranslations("common.bar");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const menuItems = useMemo(
    () => [
      {
        id: "home",
        icon: <HomeIcon sx={{ fontSize: 24, color: pathname === ROUTER_HOME ? COLOR_PRIMARY : COLOR_BLACK }} />,
        label: t("home"),
        link: ROUTER_HOME,
      },
      {
        id: "scan-qr",
        icon: (
          <QrCodeScannerIcon sx={{ fontSize: 24, color: pathname === ROUTER_SCAN ? COLOR_PRIMARY : COLOR_BLACK }} />
        ),
        label: t("scan_qr"),
        link: ROUTER_SCAN,
      },
      {
        id: "settings",
        icon: <SettingsIcon sx={{ fontSize: 24, color: pathname.includes("setting") ? COLOR_PRIMARY : COLOR_BLACK }} />,
        label: t("settings"),
        link: "/settings",
        subItems: [
          { id: "personal", label: t("personal"), link: ROUTER_SETTING_PERSONAL },
          { id: "language", label: t("language"), link: ROUTER_SETTING_LANGUAGE },
          { id: "terms", label: t("terms"), link: ROUTER_SETTING_POLICY },
          { id: "notification", label: t("notification"), link: ROUTER_SETTING_NOTIFICATION },
        ],
      },
      {
        id: "corner",
        icon: <TryIcon sx={{ fontSize: 24, color: pathname === ROUTER_MY_CORNER ? COLOR_PRIMARY : COLOR_BLACK }} />,
        label: t("my_corner"),
        link: ROUTER_MY_CORNER,
      },
      // { id: "language", icon: <TranslateIcon sx={{ fontSize: 24, color: "white" }} />, label: "Language", link: "/" },
      // { id: "terms", icon: <PolicyIcon sx={{ fontSize: 24, color: "white" }} />, label: "Term & Policies", link: "/" },
      // {
      //   id: "notification",
      //   icon: <NotificationsIcon sx={{ fontSize: 24, color: "white" }} />,
      //   label: "Notification",
      //   link: "/",
      // },
    ],
    [pathname],
  );

  const handleToggle = () => {
    setOpen(!open);
    onToggle(!open);
    if (!open && selectedItem) setOpenSubmenu(selectedItem);
  };

  const handleSelect = (itemId: string, subItemId?: string) => {
    setSelectedItem(itemId);
    if (itemId !== selectedItem) setOpenSubmenu(itemId);
    if (onSelect) onSelect(itemId, subItemId);
  };

  return (
    <ExpandedDrawer variant="permanent" open={open}>
      <Box sx={{ border: "1px solid #E5E7EB", height: "62px", display: "flex", alignItems: "center" }}>
        <Logo src="/images/victory_logo.svg" alt="logo" open={open} />
      </Box>
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <React.Fragment key={item.id}>
            <ListItem disablePadding>
              <ListItemButton
                selected={selectedItem === item.id}
                onClick={() => {
                  if (item.subItems) {
                    if (!open) {
                      handleSelect(item.id);
                    } else {
                      setOpenSubmenu(openSubmenu === item.id ? null : item.id);
                    }
                  } else {
                    router.push(item.link);
                    // handleSelect(item.id);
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
                  padding: open ? "8px 16px" : "8px",
                  "&:hover": {
                    backgroundColor: COLOR_PRIMARY_BG,
                    color: COLOR_PRIMARY,
                    borderRight: "4px solid #BB2649",
                    span: {
                      fontWeight: "600",
                    },
                  },
                  ...(pathname === item.link
                    ? {
                        backgroundColor: COLOR_PRIMARY_BG,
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
                  {React.cloneElement(item.icon)}
                </ListItemIcon>
                {open && <ListItemText primary={item.label} />}
                {open && item.subItems && (
                  <IconButton size="small" edge="end" onClick={() => setOpenSubmenu(item.id)}>
                    {openSubmenu === item.id ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
                )}
              </ListItemButton>
            </ListItem>
            {item.subItems && open && (
              <Collapse in={openSubmenu === item.id} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.subItems.map((subItem) => (
                    <ListItem key={subItem.id} disablePadding>
                      <ListItemButton
                        sx={{
                          pl: 4,
                          ...(pathname === subItem.link
                            ? {
                                backgroundColor: COLOR_PRIMARY_BG,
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
                        onClick={() => {
                          handleSelect(item.id, subItem.id);
                          if (subItem.id && subItem.link) {
                            router.push(subItem.link);
                          }
                        }}
                      >
                        <ListItemText primary={subItem.label} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
      {open && <FooterSidebar>Victory Moments © {getYearCurrent()}</FooterSidebar>}
      <IconButton
        color="inherit"
        aria-label="toggle drawer"
        onClick={handleToggle}
        sx={{
          ...(open
            ? {
                position: "fixed",
                left: 240,
                bottom: 60,
                boxShadow: "0 2px 8px rgba(141, 141, 148, 0.28)",
                "&:hover": { backgroundColor: "#FFFFFF" },
              }
            : {
                left: "50%",
                bottom: 10,
                position: "absolute",
                "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.1)" },
              }),
          backgroundColor: "#FFFFFF",
          transform: "translateX(-50%)",
        }}
      >
        {open ? <ArrowBackIosNewIcon fontSize="small" /> : <MoreVertIcon />}
      </IconButton>
    </ExpandedDrawer>
  );
};

export default Sidebar;
