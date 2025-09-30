"use client";
import { useGetConfigurationQuery } from "@/features/settings/hooks/model";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useLocale } from "use-intl";

const StyledBox = styled(Box)(({ theme }) => ({
  paddingTop: theme.spacing(1),
  paddingBottom: theme.spacing(2),
  width: "95%",
  margin: "0 auto",
}));

export default function PoliciesClient() {
  const config = useGetConfigurationQuery({});
  const locale = useLocale();
  const policies = config.data?.configurations || [];
  const policyKey = locale === "vi" ? "vi_term_and_policy" : "en_term_and_policy";
  const policyContent = policies.find((p: any) => p.key === policyKey)?.value;

  return (
    <StyledBox>
      <div dangerouslySetInnerHTML={{ __html: policyContent || "" }} />
    </StyledBox>
  );
}