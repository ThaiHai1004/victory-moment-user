"use client";

import { Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import NxButton from "./NxButton";
import { ReactNode } from "react";

export interface MxDialogBaseProps {
  open: boolean;
  icon?: ReactNode;
  title?: string;
  children?: ReactNode;
  onClose: () => void;
  onConfim?: () => void;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
}

export default function NxDialog({
  open,
  icon,
  title,
  children,
  onClose,
  onConfim,
  cancelText = "Later",
  confirmText = "Verify now",
  loading = false,
}: MxDialogBaseProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      slotProps={{
        paper: {
          sx: { borderRadius: 3, width: "30%" },
        },
      }}
      aria-labelledby="dialog-title"
    >
      {icon && <Box sx={{ display: "flex", justifyContent: "center", pt: 3 }}>{icon}</Box>}
      {title && (
        <DialogTitle id="dialog-title" sx={{ textAlign: "center", fontWeight: "bold", fontSize: "1.5rem" }}>
          {title}
        </DialogTitle>
      )}
      <DialogContent sx={{ textAlign: "center" }}>{children}</DialogContent>
      <DialogActions sx={{ justifyContent: "center", p: 2, gap: 2 }}>
        <NxButton variant="outlined" type="submit" size="large" nxColor="black" fullWidth>
          {cancelText}
        </NxButton>
        <NxButton variant="primary" type="submit" size="large" nxColor="white" nxBackgroundColor="#BB2649" fullWidth>
          {confirmText}
        </NxButton>
      </DialogActions>
    </Dialog>
  );
}
