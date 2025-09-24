"use client";

import { Policies } from "@apollo/client/cache";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Accordion, AccordionDetails, AccordionSummary, Box, IconButton, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import { useLocale, useTranslations } from "next-intl";
import { StyledTitle } from "./LanguageSetting";
import ArrowBackIcon from "../icon/ArrowBackIcon";
import { useRouter } from "next/navigation";

const PoliciesSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "472px",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    padding: "8px 20px",
  },
}));

export default function PoliciesSetting() {
  const t = useTranslations("PolicySetting");
  const locale = useLocale();
  const policiesString = localStorage.getItem("configurations");
  const policies = policiesString ? JSON.parse(policiesString) : [];
  const router = useRouter();

  const policyKey = locale === "vi" ? "vi_term_and_policy" : "en_term_and_policy";
  const policyContent = policies.find((p: any) => p.key === policyKey)?.value;

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PoliciesSettingContainer>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 1,
          }}
        >
          {/* Hiển thị nút back ở mobile */}
          <Box sx={{ display: { xs: "block", sm: "none" }, mr: 1 }}>
            <IconButton onClick={() => router.back()} sx={{ color: "#141718" }}>
              <ArrowBackIcon sx={{ color: "#141718" }} width={24} height={24} />
            </IconButton>
          </Box>
          <StyledTitle variant="h5" sx={{ flexGrow: 1 }}>
            {t("title")}
          </StyledTitle>
          <Box sx={{ width: 40, height: 40 }}></Box>
        </Box>
        <Divider sx={{ mt: 1, mb: 1 }} />

        <Box sx={{ mt: 3 }}>
          <Accordion sx={{ mb: 2, borderRadius: "10px !important", border: "1px solid #E0E2E5" }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content" id="panel1-header">
              <Typography component="span" sx={{ fontWeight: 600 }}>
                {t("policy")}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ borderTop: "1px solid #E0E2E5", pt: 3, pb: 3, color: "#141718" }}>
              <div dangerouslySetInnerHTML={{ __html: policyContent || "" }} />{" "}
            </AccordionDetails>
          </Accordion>
        </Box>
      </PoliciesSettingContainer>
    </Box>
  );
}
