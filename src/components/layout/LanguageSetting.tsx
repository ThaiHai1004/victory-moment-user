"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import { useUpdateMeMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { usePathname, useRouter } from "@/i18n/navigation";
import { RootState } from "@/store/store";
import { Box, IconButton, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import ArrowBackIcon from "../icon/ArrowBackIcon";

const PersonalSettingContainer = styled("div")(({ theme }) => ({
  color: "#141718",
  position: "relative",
  width: "472px",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    padding: "10px 14px",
  },
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  lineHeight: "32px",
  // marginTop: theme.breakpoints.up("lg") ? 16 : 8,
  [theme.breakpoints.down("sm")]: {
    fontSize: "20px",
    textAlign: "center",
    lineHeight: "28px",
  },
}));

const StyledDesc = styled(Typography)(({ theme }) => ({
  marginTop: 8,
  fontSize: 14,
  fontWeight: 400,
  lineHeight: "24px",
  [theme.breakpoints.down("sm")]: {
    lineHeight: "20px",
  },
}));

export default function LanguageSetting() {
  const t = useTranslations("LanguageSetting");
  const router = useRouter();
  const pathname = usePathname();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [value, setValue] = useState<boolean>(Boolean(profile?.settings.language === "vi"));
  const [loading, setLoading] = useState<boolean>(false);

  const [updateMeMutation] = useUpdateMeMutation();
  const { getGraphQLErrorMessage } = useError();

  const onSubmit = async (data: string) => {
    await withMutation(updateMeMutation)({
      variables: {
        form: { settings: { ...profile?.settings, language: data } },
      },
    })
      .then(async (result) => {
        toast.success(result.updateMe.message);
        setLoading(false);
        await setProfileCookieOnServer({
          ...profile,
          settings: { ...profile?.settings, language: data },
        });
        router.replace(pathname, { locale: data });
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
        setLoading(false);
      });
  };

  const handleChange = (e: boolean) => {
    setValue(e);
    onSubmit(e ? "vi" : "en");
  };

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PersonalSettingContainer>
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
        <Divider sx={{ mt: 1, mb: 1, color: "#E0E2E5" }} />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <StyledDesc variant="body1">{t("desc")}</StyledDesc>
          <LanguageSwitcher value={value} setValue={handleChange} isChange={false} loading={loading} />
        </Box>
      </PersonalSettingContainer>
    </Box>
  );
}
