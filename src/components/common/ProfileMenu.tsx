"use client";

import { ListItemIcon, ListItemText, Menu, MenuItem, styled } from "@mui/material";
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
    lineHeight: "24px",
    fontWeight: 400,
  },
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  p: "8px",
  height: 40,
  display: "flex",
  alignItems: "center",
}));

export const StyledMenuList = {
  p: 0,
};

export const StyledMenuPaper = {
  borderRadius: "12px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.16), 0px 0px 4px rgba(0,0,0,0.04)",
  width: 200,
};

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
          sx: StyledMenuPaper,
        },
        list: {
          sx: StyledMenuList,
        },
      }}
    >
      <StyledMenuItem onClick={onProfileClick}>
        <ListItemIcon>
          <ProfileIcon />
        </ListItemIcon>
        <StyledListItemText>{t("personal")}</StyledListItemText>
      </StyledMenuItem>
      <StyledMenuItem onClick={onLogoutClick}>
        <ListItemIcon>
          <LogoutIcon />
        </ListItemIcon>
        <StyledListItemText sx={{ color: "#DE2C00" }}>{t("logout")}</StyledListItemText>
      </StyledMenuItem>
    </Menu>
  );
};

export default ProfileMenu;
