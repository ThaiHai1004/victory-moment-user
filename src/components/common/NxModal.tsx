"use client";

import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  SxProps,
  Theme,
} from "@mui/material";
import * as React from "react";

export interface ModalBaseProps {
  open: boolean;
  title?: string;
  titleComponent?: React.ReactNode;
  children?: React.ReactNode;
  childrenAction?: React.ReactNode;
  onClose: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  centerTitle?: boolean;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  dividers?: boolean;
  sx?: SxProps<Theme>;
  titleSx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
  actionsSx?: SxProps<Theme>;
  confirmButtonSx?: SxProps<Theme>;
  cancelButtonSx?: SxProps<Theme>;
  closeIconSx?: SxProps<Theme>;
}

export default function NxModal({
  open,
  title,
  titleComponent,
  children,
  childrenAction,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  maxWidth = "sm",
  centerTitle = false,
  dividers = false,
  sx,
  titleSx,
  contentSx,
  actionsSx,
  confirmButtonSx,
  cancelButtonSx,
  closeIconSx,
}: ModalBaseProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
      aria-labelledby="dialog-title"
      sx={{
        borderRadius: "16px !important",
        ...sx,
      }}
    >
      {(title || titleComponent) && (
        <DialogTitle
          id="dialog-title"
          sx={{
            m: 0,
            p: 2,
            fontWeight: "600",
            textAlign: centerTitle ? "center" : "left",
            ...titleSx,
          }}
        >
          {titleComponent || title}
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
              ...closeIconSx,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
      )}
      {title && <Divider color="#F4F5F6" />}
      <DialogContent
        dividers={dividers}
        sx={{
          ...contentSx,
        }}
      >
        {children}
      </DialogContent>

      {childrenAction ? (
        childrenAction
      ) : (
        <DialogActions
          sx={{
            ...actionsSx,
          }}
        >
          <Button
            onClick={onClose}
            disabled={loading}
            sx={{
              ...cancelButtonSx,
            }}
          >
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
                ...confirmButtonSx,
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
