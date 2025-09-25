import { ROUTER_HOME, ROUTER_MY_CORNER, ROUTER_SCAN } from "@/types/models/path";
import { COLOR_ICON_LAYOUT, COLOR_PRIMARY, COLOR_WHITE } from "@/utils/theme";
import { Try as TryIcon } from "@mui/icons-material";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import bg from "../../../public/images/Bottom_Navigation.svg";
import ScanQrIcon from "../icon/ScanQRIcon";
import Image from "next/image";
import HomeIcon from "../icon/HomeIcon";
import MyConnerIcon from "../icon/MyConnerIcon";
import { useGuestDialog } from "@/hooks/useGuestDialog";
import { BProgress } from "@bprogress/core";
import { LOGIN_PATH } from "@/utils/constant";
import NxDialog from "./NxDialog";
import NoteIcon from "../icon/NoteIcon";
import { Typography } from "@mui/material";
import { useEffect } from "react";

// const BottomBarContainer = styled("div")(({ theme }) => ({
//   display: "none",
//   [theme.breakpoints.down("sm")]: {
//     position: "fixed",
//     left: 0,
//     right: 0,
//     bottom: 0,
//     height: "78px",
//     width: "100%",
//     zIndex: 9999,
//     display: "block",
//     background: "#ffffff",
//     boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//   },
// }));

const BottomBarContainer = styled("div")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("sm")]: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    // height: "78px",
    width: "100%",
    zIndex: 9999,
    display: "block",
    // background: "#ffffff",
    // boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
}));

const CardHidden = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    position: "absolute",
    bottom: 0,
    height: "88px",
    width: "100%",
    boxShadow: "0px 0px 4px 0px rgba(0, 0, 0, 0.06)",
    backgroundColor: COLOR_WHITE,
  },
}));

const FloatingBtn = styled("div")(({}) => ({
  position: "absolute",
  top: 0,
  left: "50%",
  transform: "translateX(-50%)",
  width: 64,
  height: 64,
  padding: 1,
  borderRadius: "50%",
  background: "#FFFFFF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderTop: "1px solid rgba(0,0,0,0.1)",
  // boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
  // boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  cursor: "pointer",
}));

const TextQcCode = styled("span")(({}) => ({
  color: COLOR_WHITE,
  padding: "5px 16px",
  backgroundColor: COLOR_PRIMARY,
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  top: "66px",
  borderRadius: "99px",
  fontSize: "12px",
  fontWeight: 400,
}));

export default function BottomBar() {
  const t = useTranslations("common.bar");
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const pathname = usePathname();
  const [value, setValue] = React.useState(pathname === ROUTER_HOME ? 0 : pathname === ROUTER_MY_CORNER ? 1 : -1);
  const router = useRouter();

  const { requireLogin, GuestDialogProps } = useGuestDialog();

  useEffect(() => {
    if (![ROUTER_HOME, ROUTER_MY_CORNER, ROUTER_SCAN].includes(pathname)) {
      setValue(-2);
    }
  }, [pathname]);

  const handleChange = (val: number) => {
    if (val === 0) {
      setValue(val);
      BProgress.start();
      router.push(ROUTER_HOME);
    }

    if (val === 1) {
      requireLogin(() => {
        setValue(val);
        BProgress.start();
        router.push(ROUTER_MY_CORNER);
      });
    }

    if (val === -1) {
      requireLogin(() => {
        setValue(val);
        BProgress.start();
        router.push(ROUTER_SCAN);
      });
    }
  };

  return (
    <BottomBarContainer>
      <Box sx={{ position: "relative" }}>
        <CardHidden />
        <BottomNavigation
          showLabels
          value={value}
          onChange={(_, newValue) => {
            handleChange(newValue);
          }}
          sx={{
            gap: 10,
            backgroundColor: "transparent",
            backgroundImage: `url(${bg.src})`,
            height: "110px !important",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <BottomNavigationAction
            sx={{
              mt: 1.5,
              ".MuiBottomNavigationAction-label": {
                fontSize: "12px",
              },
              ...(value === 0
                ? {
                    span: {
                      color: COLOR_PRIMARY,
                      fontWeight: 600,
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        "@media (max-width:390px)": {
                          top: "10px !important",
                        },
                        "@media (max-width:600px)": {
                          top: "7px",
                        },
                        left: "45px",
                        right: "45px",
                        height: "2px",
                        backgroundColor: COLOR_PRIMARY,
                      },
                    },
                  }
                : {
                    span: { color: COLOR_ICON_LAYOUT },
                  }),
            }}
            label={t("home")}
            icon={
              <HomeIcon active={value === 0} style={{ marginBottom: "11px" }} />
              // <HomeIcon
              //   sx={{
              //     fontSize: 32,
              //     ...(value === 0
              //       ? {
              //           color: COLOR_PRIMARY,
              //         }
              //       : {
              //           color: COLOR_ICON_LAYOUT,
              //         }),
              //   }}
              // />
            }
          />
          <BottomNavigationAction
            onClick={() => {
              requireLogin(() => {});
            }}
            sx={{
              mt: 1,
              ".MuiBottomNavigationAction-label": {
                fontSize: "12px",
              },
              ...(value === 1
                ? {
                    span: {
                      color: COLOR_PRIMARY,
                      fontWeight: 600,
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        "@media (max-width:390px)": {
                          top: "14px !important",
                        },
                        "@media (max-width:600px)": {
                          top: "10px",
                        },
                        left: "45px",
                        right: "45px",
                        height: "2px",
                        backgroundColor: COLOR_PRIMARY,
                      },
                    },
                  }
                : {
                    span: { color: COLOR_ICON_LAYOUT },
                  }),
            }}
            label={t("my_corner")}
            icon={
              <MyConnerIcon active={value === 1} style={{ marginBottom: "10px" }} />
              // <TryIcon
              //   sx={{
              //     fontSize: 28,
              //     ...(value === 1
              //       ? {
              //           color: COLOR_PRIMARY,
              //         }
              //       : {
              //           color: COLOR_ICON_LAYOUT,
              //         }),
              //   }}
              // />
            }
          />
        </BottomNavigation>

        <FloatingBtn
          onClick={() => {
            handleChange(-1);
          }}
        >
          <Box
            sx={{
              borderRadius: "50%",
              border: "1px solid #EAECF0",
              width: "48px",
              height: "48px",
              backgroundColor: COLOR_PRIMARY,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              span: {
                color: COLOR_WHITE,
              },
            }}
          >
            <Image src="/icons/scan.svg" alt="scan-icon" width={24} height={24} />
          </Box>
        </FloatingBtn>
        <TextQcCode>{t("scan_qr")}</TextQcCode>
      </Box>
      <NxDialog
        {...GuestDialogProps}
        icon={<NoteIcon active={false} width={50} height={50} />}
        title={tGuestLogin("title")}
        confirmText={tGuestLogin("confirmText")}
        closeText={tGuestLogin("closeText")}
      >
        <Typography>{tGuestLogin("description")}</Typography>
      </NxDialog>
    </BottomBarContainer>
  );
}
