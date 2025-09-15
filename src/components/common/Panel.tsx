"use client";

import { WIDTH_LAYOUT_PANEL } from "@/utils/theme";
import { BProgress } from "@bprogress/core";
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface PanelProps {
  menuItems?: {
    id: string;
    label: string;
    subItems?: { id: string; label: string; icon?: React.ReactElement; link?: string; content?: React.ReactNode }[];
  }[];
  onSelect?: (itemId: string, subItemId?: string) => void;
  open?: boolean;
  onToggle: (open: boolean) => void;
  selectedItem: any;
  setSelectedItem: any;
  selectedSubItem: any;
  setSelectedSubItem: any;
}

const Panel: React.FC<PanelProps> = ({ menuItems, onSelect, open }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);

  // Match URL để active menu/submenu
  useEffect(() => {
    if (!menuItems) return;
    let matchedItem: string | null = null;
    let matchedSubItem: string | null = null;

    menuItems.forEach((item) => {
      if (item.subItems) {
        item.subItems.forEach((sub) => {
          if (sub.link === pathname) {
            matchedItem = item.id;
            matchedSubItem = sub.id;
          }
          setSelectedItem(matchedItem);
          setSelectedSubItem(matchedSubItem);
        });
      } else if (item.subItems === undefined && item.id === pathname) {
        setSelectedSubItem(null);
      }
    });
  }, [pathname, menuItems]);

  const renderContent = () => {
    if (!selectedItem) return <></>;
    const currentItem = menuItems?.find((item) => item.id === selectedItem);

    if (currentItem?.subItems) {
      return (
        <Box sx={{ p: 3, marginLeft: 8 }}>
          <Typography variant="h6">{currentItem.label}</Typography>
          <List>
            {currentItem.subItems.map((subItem) => (
              <ListItem
                key={subItem.id}
                disablePadding
                sx={{
                  p: 1,
                  pl: 3,
                  mb: 1,
                  borderRadius: 6,
                  transition: "background-color 0.3s ease",
                  backgroundColor: selectedItem === subItem.id ? "#E3F2FD" : "transparent",
                  "&:hover": {
                    backgroundColor: selectedItem === subItem.id ? "#BBDEFB" : "#F4F5F6",
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: open ? 36 : 0, justifyContent: "center" }}>
                  {subItem.icon && React.cloneElement(subItem.icon)}
                </ListItemIcon>
                <ListItemText
                  primary={subItem.label}
                  onClick={() => {
                    setSelectedItem(selectedItem);
                    setSelectedSubItem(subItem.id);
                    onSelect && onSelect(selectedItem, subItem.id);
                    BProgress.start();
                    subItem.link && router.push(subItem.link);
                  }}
                  sx={{
                    cursor: "pointer",
                    pl: 2,
                    "& .MuiTypography-root": {
                      fontWeight: selectedSubItem === subItem.id ? 600 : 400,
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      );
    }
  };

  return selectedItem ? (
    <Box
      sx={{ flexGrow: 1, backgroundColor: "#fff", minHeight: "100vh", width: WIDTH_LAYOUT_PANEL, marginLeft: "180px" }}
    >
      {renderContent()}
    </Box>
  ) : null;
};

export default Panel;
