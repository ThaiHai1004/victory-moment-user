"use client";

import NxDialog from "@/components/common/NxDialog";
import NxModal from "@/components/common/NxModal";
import SuccessIcon from "@/components/icon/SuccessIcon";
import theme, { COLOR_BLACK, COLOR_BORDER } from "@/utils/theme";
import { Box, Button, DialogActions, Typography } from "@mui/material";
import { useTranslations } from "next-intl";

interface ProcessAwardProps {
  open: boolean;
  loading: boolean;
  onLater: () => void;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ProcessAwardDialog({ open, loading, onLater, onConfirm, onClose }: ProcessAwardProps) {
  const t = useTranslations("common");

  return (
    // <NxDialog
    //   loading={loading}
    //   open={open}
    //   onClose={onLater}
    //   title={t("success")}
    //   closeText={t("later")}
    //   icon={<SuccessIcon height={60} width={60} />}
    //   confirmText={t("verify_now")}
    //   onConfirm={onConfirm}
    // >
    //   <Typography>{t("progress_verify_label")}</Typography>
    // </NxDialog>

    <NxModal
      open={open}
      maxWidth="xs"
      onClose={onClose}
      confirmText="Confirm"
      cancelText="Skip"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 16,
          maxWidth: 400,
          width: "100%",
          padding: "16px",
          gap: "16px",
          [theme.breakpoints.down("sm")]: {
            padding: "24px",
          },
        },
      }}
      contentSx={{
        p: 0,
        textAlign: "center",
      }}
      childrenAction={
        <DialogActions sx={{ justifyContent: "center", gap: 2, pt: 2 }}>
          <Button
            loading={loading}
            variant="outlined"
            sx={{
              height: 48,
              fontSize: "16px",
              lineHeight: "24px",
              borderRadius: "50px",
              textTransform: "none",
              py: 2,
              color: COLOR_BLACK,
              "@media (max-width:390px)": {
                // px: 8,
              },
              "@media (max-width:600px)": {
                // px: 8.7,
              },
              // px: 10.5,
              width: "100%",
              fontWeight: 600,
              borderColor: COLOR_BORDER,
              "&:hover": {
                borderColor: COLOR_BLACK,
                color: COLOR_BLACK,
              },
              transition: "all 0.3s ease",
            }}
            onClick={onLater}
          >
            {t("later")}
          </Button>
          <Button
            loading={loading}
            sx={{
              height: 48,
              width: "100%",
              // background: "linear-gradient(135deg, #dc004e 0%, #b8003d 100%)",
              background: "#BB2649",
              color: "white",
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: "99px",

              "@media (max-width:390px)": {
                padding: "10px 12px",
              },
              "&:hover": {
                filter: "brightness(0.95)",
              },
            }}
            variant="contained"
            size="large"
            fullWidth
            onClick={onConfirm}
          >
            {t("verify_now")}
          </Button>
        </DialogActions>
      }
    >
      <Box>
        <Box sx={{ my: 1, textAlign: "center", mb: 2 }}>
          <img src="/icons/verify.svg" width={60} height={60} className="verify-img" alt="icon-verify" />
          <Typography
            variant="h5"
            sx={{ mt: 1, fontWeight: 600, fontSize: "20px", lineHeight: "28px", color: COLOR_BLACK }}
          >
            {t("awesome")}
          </Typography>
        </Box>
        <Typography variant="subtitle2" sx={{ textAlign: "center", color: COLOR_BLACK, lineHeight: "24px" }}>
          {t("progress_verify_label")}
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{
            textAlign: "center",
            color: COLOR_BLACK,
            lineHeight: "16px",
            fontSize: "13px",
            mt: 0.5,
            fontStyle: "italic",
          }}
        >
          {t("progress_verify_description")}
        </Typography>
      </Box>
    </NxModal>
  );
}
