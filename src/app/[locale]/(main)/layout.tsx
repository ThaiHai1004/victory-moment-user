"use client";

import { getTokenCookieOnServer } from "@/app/actions";
import BottomBar from "@/components/common/BottomBar";
import Header from "@/components/common/Header";
import Panel from "@/components/common/Panel";
import Sidebar from "@/components/common/SideBar";
import { setAccessToken } from "@/graphql/jwt/storage";
import {
  ROUTER_SETTING_LANGUAGE,
  ROUTER_SETTING_NOTIFICATION,
  ROUTER_SETTING_PERSONAL,
  ROUTER_SETTING_POLICY,
} from "@/types/models/path";
import { COLOR_ICON_LAYOUT } from "@/utils/theme";
import {
  Notifications as NotificationsIcon,
  PersonalInjury as PersonalIcon,
  Policy as PolicyIcon,
  Translate as TranslateIcon,
} from "@mui/icons-material";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { ReactNode, useEffect, useState } from "react";

const LayoutContainer = styled("div")(({}) => ({
  display: "flex",
  minHeight: "100vh",
  backgroundColor: "#f5f5f5",
}));

const LayoutContent = styled("div")(({}) => ({
  display: "flex",
  height: "calc(100vh - 64px)",
  backgroundColor: "#f5f5f5",
  "& > div": {
    width: "100%",
    boxSizing: "border-box",
  },
}));

interface MainContentProps {
  sidebarOpen: boolean;
  open: boolean;
  selectedItem?: string;
}

const MainContent = styled("main")<MainContentProps>(({ theme, sidebarOpen, open, selectedItem }) => ({
  flexGrow: 1,
  marginLeft: sidebarOpen ? 240 : selectedItem && !open ? 2 : 60,
  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  [theme.breakpoints.down("sm")]: {
    marginLeft: 0,
  },
}));

export default function MainLayout({ children }: { children: ReactNode }) {
  const t = useTranslations("common.bar");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | undefined>();
  const [selectedSubItems, setSelectedSubItems] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);

  const getCookieOnServer = async () => {
    const cookie = await getTokenCookieOnServer();
    setAccessToken(cookie);
  };

  useEffect(() => {
    getCookieOnServer();
  }, []);

  const menuItems = [
    {
      id: "settings",
      label: "Setting",
      subItems: [
        {
          id: "personal",
          label: t("personal"),
          icon: <PersonalIcon sx={{ fontSize: 20, color: COLOR_ICON_LAYOUT }} />,
          link: ROUTER_SETTING_PERSONAL,
        },
        {
          id: "language",
          label: t("language"),
          icon: <TranslateIcon sx={{ fontSize: 20, color: COLOR_ICON_LAYOUT }} />,
          link: ROUTER_SETTING_LANGUAGE,
        },
        {
          id: "terms",
          label: t("terms"),
          icon: <PolicyIcon sx={{ fontSize: 20, color: COLOR_ICON_LAYOUT }} />,
          link: ROUTER_SETTING_POLICY,
        },
        {
          id: "notification",
          label: t("notification"),
          icon: <NotificationsIcon sx={{ fontSize: 20, color: COLOR_ICON_LAYOUT }} />,
          link: ROUTER_SETTING_NOTIFICATION,
        },
      ],
    },
  ];

  const handleSelect = (itemId: string, subItemId?: string) => {
    if (subItemId) {
      setSelectedSubItems((prev) => ({
        ...prev,
        [itemId]: subItemId,
      }));
    } else {
      if (itemId === selectedItem) {
        setSelectedItem(undefined);
      } else {
        setSelectedItem(itemId);
      }
    }
  };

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

  return (
    <>
      <LayoutContainer>
        <Box sx={{ display: "flex" }}>
          <Sidebar onSelect={handleSelect} open={open} onToggle={handleToggle} />
          <Box>
            <Panel
              selectedItem={selectedItem}
              selectedSubItem={selectedItem ? selectedSubItems[selectedItem] : undefined}
              menuItems={menuItems}
              onSelect={handleSelect}
              open={open}
              onToggle={handleChangeOpen}
            />
          </Box>
        </Box>
        <MainContent sidebarOpen={sidebarOpen} open={open} selectedItem={selectedItem}>
          <Header />
          <LayoutContent>{children}</LayoutContent>
        </MainContent>
      </LayoutContainer>
      <BottomBar />
    </>
  );
}
