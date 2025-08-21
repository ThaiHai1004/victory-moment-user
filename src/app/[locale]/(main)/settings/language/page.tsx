"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import { useUpdateMeMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { usePathname, useRouter } from "@/i18n/navigation";
import { RootState } from "@/store/store";
import { Box, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const PersonalSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "500px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    padding: "10px 14px",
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
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="body1" sx={{ mt: 1 }}>
            {t("desc")}
          </Typography>
          <LanguageSwitcher value={value} setValue={handleChange} isChange={false} loading={loading} />
        </Box>
      </PersonalSettingContainer>
    </Box>
  );
}
