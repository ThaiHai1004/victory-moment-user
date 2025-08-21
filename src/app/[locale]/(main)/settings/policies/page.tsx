"use client";

import PoliciesSetting from "@/components/layout/PoliciesSetting";
import { styled } from "@mui/material/styles";

const PoliciesSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "500px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

export default function Policies() {
  return <PoliciesSetting></PoliciesSetting>;
}
