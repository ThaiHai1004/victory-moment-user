"use client";

import { WIDTH_LAYOUT_PANEL } from "@/utils/theme";
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";

interface PanelProps {
  selectedItem?: string;
  menuItems?: {
    id: string;
    label: string;
    subItems?: { id: string; label: string; icon?: React.ReactElement; link?: string; content?: React.ReactNode }[];
  }[];
  onSelect?: (itemId: string, subItemId?: string) => void;
  open?: boolean;
  onToggle: (open: boolean) => void;
  selectedSubItem?: string;
}

const Panel: React.FC<PanelProps> = ({ selectedItem, menuItems, onSelect, open, onToggle, selectedSubItem }) => {
  const router = useRouter();

  const renderContent = () => {
    if (!selectedItem || open) return null;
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
                  backgroundColor: selectedSubItem === subItem.id ? "#E3F2FD" : "transparent",
                  "&:hover": {
                    backgroundColor: selectedSubItem === subItem.id ? "#BBDEFB" : "#F4F5F6",
                    borderColor: "#E0E2E5",
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: open ? 36 : 0, justifyContent: "center" }}>
                  {subItem.icon && React.cloneElement(subItem.icon)}
                </ListItemIcon>
                <ListItemText
                  primary={subItem.label}
                  onClick={() => {
                    onSelect && onSelect(selectedItem, subItem.id);
                    subItem.link && router.push(subItem.link);
                  }}
                  sx={{
                    cursor: "pointer",
                    pl: 2,
                    "& .MuiTypography-root": {
                      fontWeight: selectedSubItem === subItem.id ? 600 : 400,
                      "&:hover": {
                        fontWeight: 900,
                      },
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      );
    }
    return <Typography sx={{ p: 3, marginLeft: 10 }}>No submenu available.</Typography>;
  };

  return selectedItem && !open ? (
    <Box sx={{ flexGrow: 1, backgroundColor: "#fff", minHeight: "100vh", width: WIDTH_LAYOUT_PANEL }}>
      {renderContent()}
    </Box>
  ) : null;
};

export default Panel;
