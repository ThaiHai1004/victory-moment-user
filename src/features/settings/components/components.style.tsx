import { Box, InputBase, styled, Typography } from "@mui/material";

export const StyledForm = styled("form")(({ theme }) => ({
  paddingBottom: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    marginBottom: "100px",
    marginTop: theme.spacing(2),
  },
}));

export const BorderInput = styled("div")(() => ({
  border: "1px solid #E0E2E5",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  padding: "12px 20px",
}));


export const StyledAvatarBox = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {},
}));

export const StyledInputBase = styled(InputBase)(({ theme }) => ({
  flex: 1,
  lineHeight: "24px",
  "& .MuiInputBase-input": {
    color: "#141718",
    fontSize: "14px",
    lineHeight: "24px",
    paddingTop: 0,
    paddingBottom: 0,
  },
}));


export const StyledInterestListBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  flexWrap: "wrap",
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

export const StyledTitleModal = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: 14,
  lineHeight: "24px",
  color: "#141718",
  letterSpacing: "0px",
  marginBottom: theme.spacing(1),
}));

export const StyledModalActionBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  padding: "24px",
  gap: theme.spacing(2),
}));