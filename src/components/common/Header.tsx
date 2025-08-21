"use client";

import { deleteProfileCookie } from "@/app/actions";
import authSlice from "@/features/auth/authSlice";
import { RootState } from "@/store/store";
import { AccountCircle, Notifications as NotificationsIcon } from "@mui/icons-material";
import LogoutIcon from "@mui/icons-material/Logout";
import { AppBar, Badge, IconButton, Toolbar } from "@mui/material";
import { styled } from "@mui/material/styles";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const AppBarHeader = styled(AppBar)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.authUser.current);

  return (
    <AppBarHeader position="static" color="default" elevation={0}>
      <Toolbar>
        {/* <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Input keyword"
            inputProps={{ "aria-label": "search" }}
          />
        </Search>
        <IconButton
          color="inherit"
          sx={{ ml: 2 }}
          onClick={() => console.log("Menu clicked")}
        >
          <div style={{ width: "24px", height: "24px", background: "#000" }} />{" "}
        </IconButton> */}
        <div style={{ flexGrow: 1 }} /> {/* Đẩy các phần tử sang phải */}
        <IconButton color="inherit">
          <Badge badgeContent={9} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <IconButton
          color="inherit"
          sx={{ ml: 1 }}
          // Thêm hành động cho avatar (ví dụ: mở profile)
          onClick={() => console.log("Profile clicked")}
        >
          <AccountCircle />
        </IconButton>
        <IconButton
          color="inherit"
          sx={{ ml: 1 }}
          onClick={async () => {
            const handleLocalLogout = async () => {
              dispatch(authSlice.actions.logout());
              await deleteProfileCookie();
              router.push("/login");
            };

            const handleSocialLogout = async () => {
              dispatch(authSlice.actions.logout());
              await deleteProfileCookie();
              await signOut({
                redirect: true,
                callbackUrl: "/login",
              });
            };

            if (profile?.linkedInId || profile?.facebookId || profile?.googleId) {
              await handleSocialLogout();
            } else {
              await handleLocalLogout();
            }
          }}
        >
          <LogoutIcon />
        </IconButton>
      </Toolbar>
    </AppBarHeader>
  );
};

export default Header;
