"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";

const PoliciesSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "650px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    padding: "10px 14px",
  },
}));

export default function PoliciesSetting() {
  const t = useTranslations("PolicySetting");

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PoliciesSettingContainer>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 550,
            mt: {
              sm: 1,
              lg: 2,
            },
            "@media (max-width:600px)": {
              textAlign: "center",
            },
          }}
        >
          {t("title")}
        </Typography>
        <Divider sx={{ mt: 1, mb: 1 }} />

        <Box sx={{ mt: 3 }}>
          <Accordion sx={{ mb: 2, borderRadius: "10px !important", border: "1px solid #E0E2E5" }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content" id="panel1-header">
              <Typography component="span" sx={{ fontWeight: 600 }}>
                {t("term")}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ borderTop: "1px solid #E0E2E5", pt: 3, pb: 3 }}>
              A Terms and Conditions agreement is not required by law, unlike a Privacy Policy, but it's highly
              recommended to have one as you can prevent abuses happening to your website or mobile app, and to limit
              your own liability as the owner of the online business. Without this kind of agreement in place, and
              without it being properly enforced, there's no way for you can legally limit or control how anyone can use
              or can't use your website or app. Issues of copyright infringement can appear if users make use of your
              content without your permission or issues of abuses such as someone spamming other users or posting
              defamatory content on your website. A Terms & Conditions agreement lets you include language to forbid
              such activity, and can also provide a remedy (such as accounts deletion) in the event these abuses do
              occur.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              borderRadius: "10px !important",
              border: "1px solid #E0E2E5",
              "&:before": { height: 0 },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel2-content" id="panel2-header">
              <Typography component="span" sx={{ fontWeight: 600 }}>
                {t("policy")}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ borderTop: "1px solid #E0E2E5", pt: 3, pb: 3 }}>
              A Terms and Conditions agreement is not required by law, unlike a Privacy Policy, but it's highly
              recommended to have one as you can prevent abuses happening to your website or mobile app, and to limit
              your own liability as the owner of the online business. Without this kind of agreement in place, and
              without it being properly enforced, there's no way for you can legally limit or control how anyone can use
              or can't use your website or app. Issues of copyright infringement can appear if users make use of your
              content without your permission or issues of abuses such as someone spamming other users or posting
              defamatory content on your website. A Terms & Conditions agreement lets you include language to forbid
              such activity, and can also provide a remedy (such as accounts deletion) in the event these abuses do
              occur.
            </AccordionDetails>
          </Accordion>
        </Box>
      </PoliciesSettingContainer>
    </Box>
  );
}
