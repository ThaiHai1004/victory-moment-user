import { COLOR_ICON_LAYOUT, COLOR_PRIMARY, COLOR_WHITE } from "@/utils/theme";
import { Home as HomeIcon, Try as TryIcon } from "@mui/icons-material";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import * as React from "react";
import { useRouter } from "next/navigation";
import { ROUTER_HOME, ROUTER_MY_CORNER, ROUTER_SCAN } from "@/types/models/path";
import { useTranslations } from "next-intl";

const BottomBarContainer = styled("div")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("sm")]: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    height: "78px",
    width: "100%",
    zIndex: 9999,
    display: "block",
    background: "#ffffff",
    boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
}));

const FloatingBtn = styled(Box)(({}) => ({
  position: "absolute",
  top: -25,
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
  // color: "#fff",
  // boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
  // boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  cursor: "pointer",
}));

const TextQcCode = styled("span")(({}) => ({
  color: COLOR_WHITE,
  padding: "4px 14px",
  backgroundColor: COLOR_PRIMARY,
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  top: "42px",
  borderRadius: "10px",
  fontSize: "14px",
  fontWeight: 600,
}));

export default function BottomBar() {
  const t = useTranslations("common.bar");
  const [value, setValue] = React.useState(0);
  const router = useRouter();

  const handleChange = (val: number) => {
    if (val === 0) {
      router.push(ROUTER_HOME);
    }

    if (val === 1) {
      router.push(ROUTER_MY_CORNER);
    }

    if (val === -1) {
      router.push(ROUTER_SCAN);
    }
  };

  return (
    <BottomBarContainer>
      <Box sx={{ position: "relative" }}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(_, newValue) => {
            setValue(newValue);
            handleChange(newValue);
          }}
          sx={{ gap: 10 }}
        >
          <BottomNavigationAction
            sx={{
              mt: 2,
              ...(value === 0
                ? {
                    span: { color: COLOR_PRIMARY, fontWeight: 600 },
                  }
                : {
                    span: { color: COLOR_ICON_LAYOUT },
                  }),
            }}
            label={t("home")}
            icon={
              <HomeIcon
                sx={{
                  fontSize: 32,
                  ...(value === 0
                    ? {
                        color: COLOR_PRIMARY,
                      }
                    : {
                        color: COLOR_ICON_LAYOUT,
                      }),
                }}
              />
            }
          />
          <BottomNavigationAction
            sx={{
              mt: 2,
              ...(value === 1
                ? {
                    span: { color: COLOR_PRIMARY, fontWeight: 600 },
                  }
                : {
                    span: { color: COLOR_ICON_LAYOUT },
                  }),
            }}
            label={t("my_corner")}
            icon={
              <TryIcon
                sx={{
                  fontSize: 28,
                  ...(value === 1
                    ? {
                        color: COLOR_PRIMARY,
                      }
                    : {
                        color: COLOR_ICON_LAYOUT,
                      }),
                }}
              />
            }
          />
        </BottomNavigation>

        <FloatingBtn
          onClick={() => {
            handleChange(-1);
          }}
        >
          <QrCodeScannerIcon
            fontSize="large"
            sx={{
              color: COLOR_WHITE,
              backgroundColor: COLOR_PRIMARY,
              p: 1.2,
              borderRadius: "50%",
              border: "1px solid #EAECF0",
            }}
          />
        </FloatingBtn>
        <TextQcCode>{t("scan_qr")}</TextQcCode>
      </Box>
    </BottomBarContainer>
  );
}
