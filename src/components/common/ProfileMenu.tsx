"use client";

import { AccountCircle } from "@mui/icons-material";
import { ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";


interface ProfileMenuProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  onClose: () => void;
  onProfileClick: () => void;
  onLogoutClick: () => void;
}

const ProfileMenu: FC<ProfileMenuProps> = ({ anchorEl, open, onClose, onProfileClick, onLogoutClick }) => {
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
      }}
    >
      <MenuItem onClick={onProfileClick}>
        <ListItemIcon>
          <AccountCircle fontSize="small" />
        </ListItemIcon>
        <ListItemText>Profile</ListItemText>
      </MenuItem>
      <MenuItem onClick={onLogoutClick}>
        <ListItemIcon>
          <LogoutIcon fontSize="small" color="error" />
        </ListItemIcon>
        <ListItemText sx={{ color: "error.main" }}>Log out</ListItemText>
      </MenuItem>
    </Menu>
  );
};


export default ProfileMenu;