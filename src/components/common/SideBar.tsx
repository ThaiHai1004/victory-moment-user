"use client";

import { ROUTER_HOME, ROUTER_MY_CORNER, ROUTER_SCAN } from "@/types/models/path";
import {
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  Home as HomeIcon,
  MoreVert as MoreVertIcon,
  Settings as SettingsIcon,
  Try as TryIcon,
} from "@mui/icons-material";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import {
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
import { useRouter } from "next/navigation";
import React, { useState } from "react";

// Styled components
const StyledDrawer = styled(Drawer)(({ theme }) => ({
  flexShrink: 0,
  "& .MuiDrawer-paper": {
    width: 60,
    backgroundColor: "#1a1a1a",
    color: "#fff",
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

interface MenuItem {
  id: string;
  icon: React.ReactElement;
  label: string;
  link: string;
  subItems?: { id: string; label: string; content?: React.ReactNode }[];
}

interface SidebarProps {
  menuItems?: MenuItem[];
  onSelect?: (itemId: string, subItemId?: string) => void;
  open?: boolean;
  onToggle: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  menuItems = [
    { id: "home", icon: <HomeIcon sx={{ fontSize: 24, color: "white" }} />, label: "Home", link: ROUTER_HOME },
    {
      id: "scan-qr",
      icon: <QrCodeScannerIcon sx={{ fontSize: 24, color: "white" }} />,
      label: "Scan Qr",
      link: ROUTER_SCAN,
    },
    {
      id: "settings",
      icon: <SettingsIcon sx={{ fontSize: 24, color: "white" }} />,
      label: "Setting",
      link: "/settings",
      subItems: [
        { id: "personal", label: "Personal Information" },
        { id: "language", label: "Language" },
        { id: "terms", label: "Term & Policies" },
        { id: "notification", label: "Notification" },
      ],
    },
    {
      id: "corner",
      icon: <TryIcon sx={{ fontSize: 24, color: "white" }} />,
      label: "My Corner",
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
  onSelect,
  onToggle,
}) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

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
                  "&.Mui-selected": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                  "&.Mui-selected:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                  },
                  justifyContent: open ? "flex-start" : "center",
                  padding: open ? "8px 16px" : "8px",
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
                      <ListItemButton sx={{ pl: 4 }} onClick={() => handleSelect(item.id, subItem.id)}>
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
      <IconButton
        color="inherit"
        aria-label="toggle drawer"
        onClick={handleToggle}
        sx={{
          position: "absolute",
          bottom: 16,
          left: "50%",
          transform: "translateX(-50%)",
          "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.1)" },
        }}
      >
        <MoreVertIcon />
      </IconButton>
    </ExpandedDrawer>
  );
};

export default Sidebar;
