"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { useUpdateMeMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { RootState } from "@/store/store";
import { Box, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { StyledTitle } from "./LanguageSetting";

const NotificationSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "472px",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    padding: "10px 14px",
  },
}));

const StyledDescTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "24px",
  paddingTop: "16px",
  paddingBottom: "16px",
}));

export default function NotificationSetting() {
  const t = useTranslations("NotificationSetting");
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [loading, setLoading] = useState<boolean>(false);

  const [updateMeMutation] = useUpdateMeMutation();
  const { getGraphQLErrorMessage } = useError();

  const onSubmit = async (data: boolean) => {
    await withMutation(updateMeMutation)({
      variables: {
        form: { settings: { ...profile?.settings, notificationEnabled: data } },
      },
    })
      .then(async (result) => {
        toast.success(result.updateMe.message);
        setLoading(false);
        await setProfileCookieOnServer({
          ...profile,
          settings: { ...profile?.settings, notificationEnabled: data },
        });
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
        setLoading(false);
      });
  };

  const handleChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    onSubmit(target.checked);
  };

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <NotificationSettingContainer>
        <StyledTitle
          variant="h5"
          // variant="h5"
          // sx={{
          //   fontWeight: 550,
          //   mt: {
          //     sm: 1,
          //     lg: 2,
          //   },
          //   "@media (max-width:600px)": {
          //     textAlign: "center",
          //   },
          // }}
        >
          {t("title")}
        </StyledTitle>
        <Divider sx={{ mt: 1, mb: 1 }} />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <StyledDescTypography>{t("desc")}</StyledDescTypography>
          <Switch
            disabled={loading}
            defaultChecked={Boolean(profile?.settings.notificationEnabled)}
            onChange={handleChange}
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#1C943A",
                "&:hover": {
                  backgroundColor: "rgba(20, 168, 0, 0.08)",
                },
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#1C943A",
              },
              "& .MuiSwitch-track": {
                backgroundColor: "gray",
              },
              "& .MuiSwitch-thumb": {
                backgroundColor: "#fff",
              },
            }}
          />
        </Box>
      </NotificationSettingContainer>
    </Box>
  );
}
