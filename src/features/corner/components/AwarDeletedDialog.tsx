"use client";

import NxModal from "@/components/common/NxModal";
import { ROUTER_HOME } from "@/types/models/path";
import { COLOR_BLACK, COLOR_PRIMARY } from "@/utils/theme";
import { BProgress } from "@bprogress/core";
import { Box, Button, DialogActions, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { title } from "process";

interface AwarDeletedDialogProps {
  open: boolean;
  onClose?: () => void;
  title?: string;
  isAdminDeleted?: boolean;
  isReceiverDeleted?: boolean;
}

export default function AwarDeletedDialog({
  open,
  onClose,
  isAdminDeleted,
  isReceiverDeleted,
  title,
}: AwarDeletedDialogProps) {
    const tException = useTranslations("common.notification.exception_popup");
  
  const router = useRouter();

  // const handleClose = () => {
  //   BProgress.start();
  //   router.push(ROUTER_HOME);
  // };
  const handleClose = () => {
    if (isReceiverDeleted) {
      BProgress.start();
      router.push(ROUTER_HOME);
    }
    if (onClose) {
      onClose();
    }
  };


  return (
    <NxModal
      open={open}
      maxWidth="xs"
      onClose={handleClose}
      confirmText="Confirm"
      cancelText="Skip"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 16,
          maxWidth: 400,
          width: "100%",
          padding: "16px",
          gap: "16px",
        },
      }}
      contentSx={{
        p: 0,
        textAlign: "center",
      }}
      childrenAction={
        <DialogActions sx={{ justifyContent: "center", gap: 2, pt: 1 }}>
          <Button
            sx={{
              height: 48,
              width: "100%",
              backgroundColor: COLOR_PRIMARY,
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
            onClick={handleClose}
          >
            {tException("button")}
          </Button>
        </DialogActions>
      }
    >
      <Box>
        <Box sx={{ my: 1, textAlign: "center" }}>
          <img src="/icons/ready.svg" width={60} height={60} className="verify-img" alt="icon-verify" />
          <Typography
            variant="h5"
            sx={{ mt: 1, fontWeight: 400, fontSize: "18px", lineHeight: "28px", color: COLOR_BLACK }}
          >
             {/* {title} */}
             {isReceiverDeleted? tException("award_corner_not_found.title"): title}
          </Typography>
        </Box>
        {/* <Typography variant="subtitle2" sx={{ textAlign: "center", color: COLOR_BLACK, lineHeight: "24px !important" }}>
          {description}
        </Typography> */}
      </Box>
    </NxModal>
  );
}
