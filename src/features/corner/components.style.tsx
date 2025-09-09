import { styled } from "@mui/material";


export const CornerContainer = styled("div")(({ theme }) => ({
  width: "40%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 12px",
  },
}));

export const CornerGridBox = styled("div")(() => ({
  width: "100%",
}));