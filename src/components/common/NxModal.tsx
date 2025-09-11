"use client";

import CloseIcon from "@mui/icons-material/Close";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from "@mui/material";
import * as React from "react";

export interface ModalBaseProps {
  open: boolean;
  title?: string;
  children?: React.ReactNode;
  childrenAction?: React.ReactNode;
  onClose: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  maxWidth?: "xs" | "sm" | "md" | "lg";
  centerTitle?: boolean;
}

export default function NxModal({
  open,
  title,
  children,
  childrenAction,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  maxWidth = "sm",
  centerTitle = false,
}: ModalBaseProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
      aria-labelledby="dialog-title"
      sx={{ borderRadius: "16px !important" }}
    >
      {title && (
        <DialogTitle
          id="dialog-title"
          sx={{ m: 0, p: 2, fontWeight: "600", textAlign: centerTitle ? "center" : "left" }}
        >
          {title}
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
      )}

      <DialogContent dividers>{children}</DialogContent>

      {childrenAction ? (
        childrenAction
      ) : (
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} disabled={loading}>
            {cancelText}
          </Button>
          {onConfirm && (
            <Button
              variant="contained"
              onClick={onConfirm}
              disabled={loading}
              sx={{
                ...(loading && {
                  bgcolor: "grey.400",
                  color: "white",
                  "&:hover": {
                    bgcolor: "grey.500",
                  },
                }),
              }}
            >
              {confirmText}
            </Button>
          )}
        </DialogActions>
      )}
    </Dialog>
  );
}
