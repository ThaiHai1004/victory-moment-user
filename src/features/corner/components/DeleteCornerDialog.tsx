"use client";

import NxModal from "@/components/common/NxModal";
import theme, { COLOR_BLACK, COLOR_BORDER } from "@/utils/theme";
import { Box, Button, DialogActions, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

interface DeleteCornerProps {
  open: boolean;
  loading: boolean;
  caseDelete: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteCornerDialog({ open, loading, onCancel, onConfirm, caseDelete }: DeleteCornerProps) {
  const t = useTranslations("common");
  const tCorner = useTranslations("CornerPage");

  const getDescription = useMemo(() => {
    switch (caseDelete) {
      case 1:
        return tCorner("no_submit_verify");
      case 2:
        return tCorner("not_verify");
      case 3:
        return tCorner("verified");
      default:
        return "";
    }
  }, [caseDelete]);

  return (
    <NxModal
      open={open}
      maxWidth="xs"
      onClose={onCancel}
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
                px: 8,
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
            onClick={onCancel}
          >
            {t("cancel")}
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
                padding: "10px 0px",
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
            {t("confirm")}
          </Button>
        </DialogActions>
      }
    >
      <Box>
        <Box sx={{ my: 1, textAlign: "center", mb: 2 }}>
          <img src="/icons/delete.svg" width={60} height={60} className="verify-img" alt="icon-verify" />
          <Typography
            variant="h5"
            sx={{ mt: 1, fontWeight: 600, fontSize: "20px", lineHeight: "28px", color: COLOR_BLACK }}
          >
            {tCorner("title_delete")}
          </Typography>
        </Box>
        <Typography variant="subtitle2" sx={{ textAlign: "center", color: COLOR_BLACK, lineHeight: "24px" }}>
          {getDescription}
        </Typography>
      </Box>
    </NxModal>
  );
}
