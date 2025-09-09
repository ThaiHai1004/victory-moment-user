"use client";

import { Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, styled } from "@mui/material";
import NxButton from "./NxButton";
import { ReactNode } from "react";

const StyledDialog = styled(Dialog)<{ $width?: string | number }>(({ theme }) => ({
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
const StyledWallpaperDialog = styled(Dialog)<{ $width?: string | number }>(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: theme.spacing(3),
    width: "80%",
    [theme.breakpoints.up("sm")]: {
      width: "70%",
    },
    [theme.breakpoints.up("md")]: {
      width: "50%",
    },
    [theme.breakpoints.up("lg")]: {
      width: "15%",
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


export interface MxDialogBaseProps {
  open: boolean;
  icon?: ReactNode;
  title?: string;
  children?: ReactNode;
  onClose: () => void;
  onConfim?: () => void;
  confirmText?: string;
  closeText?: string;
  width?: string | number;
  height?: string | number;
  loading?: boolean;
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
  onConfim,
  closeText = "Later",
  confirmText = "Verify now",
  loading = false,
  width = "30%",
  height = "auto",
  slotProps,
}: MxDialogBaseProps) {
  const DialogComponent = width === "15%" ? StyledWallpaperDialog : StyledDialog;

  return (
    <DialogComponent
      open={open}
      onClose={onClose}
      maxWidth={false}
      slotProps={{
        paper: {
          sx: { borderRadius: 3, width: width, height: height },
        },
      }}
      aria-labelledby="dialog-title"
      $width={width}
    >
      {icon && <Box sx={{ display: "flex", justifyContent: "center", pt: 3 }}>{icon}</Box>}
      {title && (
        <DialogTitle id="dialog-title" sx={{ textAlign: "center", fontWeight: "bold", fontSize: "1.5rem" }}>
          {title}
        </DialogTitle>
      )}
      <DialogContent sx={{ textAlign: "center" }}>{children}</DialogContent>
      <StyledDialogActions sx={{ justifyContent: "center", p: 2, gap: 2 }}>
        <NxButton variant="outlined" type="submit" size="large" nxColor="black" fullWidth onClick={onClose}>
          {closeText}
        </NxButton>
        <NxButton
          variant="primary"
          type="submit"
          size="large"
          nxColor="white"
          nxBackgroundColor="#BB2649"
          fullWidth
          onClick={onConfim}
          disabled={loading}
        >
          {confirmText}
        </NxButton>
      </StyledDialogActions>
    </DialogComponent>
  );
}
