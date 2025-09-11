"use client";

import { AccountCircle, Padding } from "@mui/icons-material";
import { ListItemIcon, ListItemText, Menu, MenuItem, styled, Typography } from "@mui/material";
import { FC } from "react";
import LogoutIcon from "../icon/LogoutIcon";
import { useTranslations } from "next-intl";
import ProfileIcon from "../icon/ProfileIcon";

interface ProfileMenuProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  onClose: () => void;
  onProfileClick: () => void;
  onLogoutClick: () => void;
}

const StyledListItemText = styled(ListItemText)(({ theme }) => ({
  cursor: "pointer",
  "& .MuiTypography-root": {
    fontSize: 14,
    lineHeight: "20px",
  },
}));

const ProfileMenu: FC<ProfileMenuProps> = ({ anchorEl, open, onClose, onProfileClick, onLogoutClick }) => {
  const t = useTranslations("common.bar");
  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            boxShadow: "0px 4px 24px rgba(0,0,0,0.1)",
            width: 200,
          },
        },
        list: {
          sx: {
            p: 0,
          },
        },
      }}
    >
      <MenuItem onClick={onProfileClick} sx={{ p: "12px"}}>
        <ListItemIcon>
          <ProfileIcon />
        </ListItemIcon>
        <StyledListItemText>{t("personal")}</StyledListItemText>
      </MenuItem>
      <MenuItem onClick={onLogoutClick} sx={{ p: "12px"}}>
        <ListItemIcon>
          <LogoutIcon />
        </ListItemIcon>
        <StyledListItemText sx={{ color: "#DE2C00" }}>{t("logout")}</StyledListItemText>
      </MenuItem>
    </Menu>
  );
};

export default ProfileMenu;
