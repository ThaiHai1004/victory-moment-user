"use client";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  styled,
} from "@mui/material";
import NxButton from "./NxButton";
import { ReactNode } from "react";

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: theme.spacing(3),
    width: "90%",
    [theme.breakpoints.up("sm")]: {
      width: "70%",
    },
    [theme.breakpoints.up("md")]: {
      width: "50%",
    },
    [theme.breakpoints.up("lg")]: {
      width: "30%",
    },
  },
}));
const StyledWallpaperDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    margin: 0,
    borderRadius: theme.spacing(3),
    width: "90%",
    padding: theme.spacing(1),
    [theme.breakpoints.up("sm")]: {
      width: "70%",
    },
    [theme.breakpoints.up("md")]: {
      width: "50%",
    },
    [theme.breakpoints.up("lg")]: {
      width: "410px",
    },
  },
}));

const StyledDialogActions = styled(DialogActions)(({ theme }) => ({
  justifyContent: "center",
  padding: theme.spacing(2),
  gap: theme.spacing(2),
  // flexDirection: "column",
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  textAlign: "center",
  fontWeight: "600",
  fontSize: "20px",
  lineHeight: "28px",
  padding: 0,
  marginBottom: theme.spacing(1),
}));

const StyledIconBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  paddingTop: theme.spacing(3),
  marginBottom: theme.spacing(3),
}));

export interface MxDialogBaseProps {
  open: boolean;
  icon?: ReactNode;
  title?: string;
  children?: ReactNode;
  onClose: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  closeText?: string;
  width?: string | number;
  height?: string | number;
  loading?: boolean;
  isModelWallpaper?: boolean;
  slotProps?: {
    dialogContent?: any;
    dialogActions?: any;
    dialogTitle?: any;
  };
}

export default function NxDialog({
  open,
  icon,
  title,
  children,
  onClose,
  onConfirm,
  closeText = "Later",
  confirmText = "Verify now",
  loading = false,
  width = "30%",
  height = "auto",
  isModelWallpaper,
  slotProps,
}: MxDialogBaseProps) {
  const DialogComponent = isModelWallpaper ? StyledWallpaperDialog : StyledDialog;

  return (
    <DialogComponent
      open={open}
      onClose={onClose}
      fullWidth={true}
      maxWidth="md"
      slotProps={{
        paper: {
          sx: { borderRadius: 3, width, height },
        },
      }}
      aria-labelledby="dialog-title"
    >
      {icon && <StyledIconBox>{icon}</StyledIconBox>}
      {title && <StyledDialogTitle id="dialog-title">{title}</StyledDialogTitle>}
      <DialogContent sx={{ textAlign: "center" }}>{children}</DialogContent>
      <StyledDialogActions sx={{ justifyContent: "center", p: 2, gap: 2 }}>
        <NxButton
          variant="outlined"
          type="submit"
          size="large"
          nxColor="black"
          fullWidth
          onClick={onClose}
          sx={{
            padding: { xs: "8px 16px", sm: "12px 24px" },
            lineHeight: "24px",
            fontSize: "16px",
            fontWeight: 600,
            height: "48px",
            minHeight: "48px",
          }}
        >
          {closeText}
        </NxButton>
        <NxButton
          variant="primary"
          type="submit"
          size="large"
          nxColor="white"
          nxBackgroundColor="#BB2649"
          fullWidth
          onClick={onConfirm}
          disabled={loading}
          sx={{
            padding: { xs: "8px 16px", sm: "12px 24px", height: "48px", minHeight: "48px" },
            lineHeight: "24px",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          {confirmText}
        </NxButton>
      </StyledDialogActions>
    </DialogComponent>
  );
}
