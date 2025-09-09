import { styled } from "@mui/material";

export const LeftPanel = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "50%",
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

export const ContentWrapper = styled("div")(() => ({
  width: "90%",
}));

export const BoxLoading = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  zIndex: 1,
  width: "45%",
  height: "-webkit-fill-available",
  top: 0,
  marginTop: "-250px",
}));



export const InterestsPanel = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  backgroundColor: "#ffffff",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    borderRadius: 0,
  },
}));

export const InterestsContentWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "70%",
  [theme.breakpoints.down("sm")]: {
    width: "50%",
  },
}));

export const InterestsContainer = styled("div")(({ theme }) => ({
  width: "50%",
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  justifyContent: "center",
  maxWidth: 600,
  margin: `${theme.spacing(4)} 0`,
}));