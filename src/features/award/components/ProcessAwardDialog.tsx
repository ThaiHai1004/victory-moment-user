"use client";

import NxModal from "@/components/common/NxModal";
import { COLOR_BLACK } from "@/utils/theme";
import { Box, Button, DialogActions, Typography } from "@mui/material";
import { useTranslations } from "next-intl";

interface ProcessAwardProps {
  open: boolean;
  onLater: () => void;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ProcessAwardDialog({ open, onLater, onConfirm, onClose }: ProcessAwardProps) {
  const t = useTranslations("common");

  return (
    <NxModal
      open={open}
      maxWidth="xs"
      onClose={onClose}
      confirmText="Confirm"
      cancelText="Skip"
      childrenAction={
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              padding: "8px 0px",
              color: COLOR_BLACK,
              "@media (max-width:390px)": {
                px: 8,
              },
              "@media (max-width:600px)": {
                px: 8.7,
              },
              px: 10.5,
              fontWeight: 600,
            }}
            onClick={onLater}
          >
            {t("later")}
          </Button>
          <Button
            sx={{
              background: "linear-gradient(135deg, #dc004e 0%, #b8003d 100%)",
              color: "white",
              fontWeight: "bold",
              textTransform: "capitalize",
              borderRadius: "99px",
              padding: "8px 0px",
              "@media (max-width:390px)": {
                padding: "10px 0px",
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
      <Box sx={{ mt: 1, mb: 1, textAlign: "center" }}>
        <img src="/icons/verify.svg" width={52} height={52} className="verify-img" alt="icon-verify" />
        <Typography variant="h5" sx={{ pb: 2, fontWeight: 600 }}>
          {t("success")}!
        </Typography>
      </Box>
      <Typography variant="subtitle2" sx={{ pb: 2 }}>
        {t("progress_verify_label")}
      </Typography>
    </NxModal>
  );
}
