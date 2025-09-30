"use client";

import { WIDTH_LAYOUT_PANEL } from "@/utils/theme";
import { Box, List, ListItem, ListItemIcon, ListItemText, styled, Typography } from "@mui/material";
import { BProgress } from "@bprogress/core";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import DeleteAccountDialog from "./DeleteAccountDialog";
import { useDeleteMeMutation, useDeletePersonalUserMutation } from "@/features/settings/hooks/model";
import { toast } from "react-toastify";
import useError from "@/hooks/useError";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { handleLogout } from "@/utils/logout";

const StyledHeadline = styled(Typography)(({ theme }) => ({
  fontFamily: "Inter",
  fontWeight: 600,
  fontSize: 24,
  lineHeight: "32px",
  letterSpacing: 0,
}));

const StyledListItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active: boolean }>(({ active }) => ({
  padding: "12px 20px",
  gap: 12,
  border: "1px solid",
  color: "#141718",
  borderColor: active ? "#EBEDF0" : "transparent",
  borderRadius: 99,
  cursor: "pointer",
  transition: "background-color 0.3s ease",
  backgroundColor: active ? "#F4F5F6" : "transparent",
  "&:hover": {
    backgroundColor: active ? "#F4F5F6" : "#F4F5F6",
  },
  minHeight: 52,
}));

const StyledSubItemText = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active: boolean }>(({ active }) => ({
  fontWeight: active ? 600 : 400,
  cursor: "pointer",
}));

const StyledListItemText = styled(ListItemText, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active: boolean }>(({ active }) => ({
  fontSize: 14,
  margin: 0,
  cursor: "pointer",
  paddingLeft: 5,
  "& .MuiTypography-root": {
    fontWeight: active ? 600 : 400,
    lineHeight: "20px",
  },
}));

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
  const profile = useSelector((state: RootState) => state.authUser.current);
  const dispatch = useDispatch();

  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);
  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const { catchError } = useError();
  const [deleteMutation, { loading: deleteLoading }] = useDeleteMeMutation({
    onError: (err) => {
      toast.error(catchError(err));
    },
    onCompleted: async (result) => {
      toast.success(result.deleteMe.message);
      setOpenDelete(false);
      await handleLogout({
        dispatch,
        router,
        profile,
      });
    },
  });

  const handleDeleteAccount = () => {
    if (!profile?.id) {
      return;
    }
    void deleteMutation({
      variables: {},
    });
  };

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
        <Box sx={{ p: 4, marginLeft: 8, width: "236px" }}>
          <StyledHeadline variant="h6">{currentItem.label}</StyledHeadline>
          <List sx={{ mt: 2 }}>
            {currentItem.subItems.map((subItem) => (
              <StyledListItem key={subItem.id} disablePadding active={selectedSubItem === subItem.id}>
                <ListItemIcon sx={{ minWidth: open ? 36 : 0, justifyContent: "center" }}>
                  {subItem.icon && React.cloneElement(subItem.icon)}
                </ListItemIcon>
                <StyledListItemText
                  disableTypography
                  active={selectedSubItem === subItem.id}
                  primary={
                    <StyledSubItemText active={selectedSubItem === subItem.id}>{subItem.label}</StyledSubItemText>
                  }
                  sx={{ ...(subItem.id === "delete_account" ? { color: "error.main" } : {}) }}
                  onClick={() => {
                    if (subItem.id === "delete_account") {
                      setOpenDelete(true);
                      return;
                    }
                    setSelectedItem(selectedItem);
                    setSelectedSubItem(subItem.id);
                    onSelect && onSelect(selectedItem, subItem.id);
                    BProgress.start();
                    subItem.link && router.push(subItem.link);
                  }}
                />
              </StyledListItem>
            ))}
          </List>

          <DeleteAccountDialog
            open={openDelete}
            loading={deleteLoading}
            onConfirm={handleDeleteAccount}
            onCancel={() => {
              setOpenDelete(false);
            }}
          />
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
