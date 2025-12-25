"use client";

import {
  deleteProfileCookie,
  getTokenCookieOnServer,
  setCookieTokenOnServer,
  setProfileCookieOnServer,
} from "@/app/actions";
import { UpdateMeInput } from "@/data-access/generated/controller-types";
import authSlice from "@/features/auth/authSlice";
import { userFormDefaultValues } from "@/features/settings/utils";
import { AccessToken, AppAccessToken } from "@/graphql/jwt/storage";
import useError from "@/hooks/useError";
import { RootState } from "@/store/store";
import { AuthUser } from "@/store/types";
import { IUserFormSubmit } from "@/types/models/user";
import { updateMe } from "@/utils/authApi";
import { DATA_TOKEN, HOME_PATH, LANGUAGE, LOGIN_PATH } from "@/utils/constant";
import { BProgress } from "@bprogress/core";
import { Box, Stack, styled, Typography } from "@mui/material";
import { useFormik } from "formik";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import * as Yup from "yup";
import messagesEn from "../../../messages/en.json";
import messagesVi from "../../../messages/vn.json";
import NxButton from "../common/NxButton";
import NxDialog from "../common/NxDialog";
import NxInput from "../common/NxInput";
import WarningIcon from "../icon/WarningIcon";

const RightPanel = styled("div")(({ theme }) => ({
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

const ContentWrapper = styled("div")(({ theme }) => ({
  alignItems: "center",
  width: "30%",
  [theme.breakpoints.down("md")]: {
    width: "70%",
    borderRadius: 0,
  },
  [theme.breakpoints.down("sm")]: {
    width: "90%",
    borderRadius: 0,
  },
}));

const StyledCreateAccountTitle = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: "24px",
  lineHeight: "32px",
  letterSpacing: 0,
  textAlign: "center",
  marginBottom: "24px",
  color: "#141718",
}));

export default function CreateNewUserRightPanel({ accessToken }: { accessToken?: AccessToken }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { getGraphQLErrorMessage } = useError();
  const [isCancelDialogOpen, setCancelDialogOpen] = useState(false);
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [language, setLanguage] = useState("en");
  const isSocialLogin = profile?.phoneNumber ? false : true;

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: isSocialLogin
      ? Yup.string().email("Invalid email address").required("Email is required")
      : Yup.string().email("Invalid email address").nullable(),
    phoneNumber: Yup.string()
      .nullable()
      .test(
        "valid-phone",
        "Phone number must be 9 digits (not starting with 0) or 10 digits (starting with 0)",
        (value) => {
          if (!value || value.trim() === "") return true;
          return /^([1-9]\d{8}|0\d{9})$/.test(value);
        },
      ),
  });

  useEffect(() => {
    const lang = localStorage.getItem(LANGUAGE) || "en";
    setLanguage(lang);
  }, []);

  const messages = language === "vi" ? messagesVi : messagesEn;

  const getCookieOnServer = async () => {
    const cookie = await getTokenCookieOnServer();
    if (cookie?.access_token && cookie?.authMethod !== "local") {
      localStorage.setItem("dataToken", JSON.stringify(cookie));
    }
  };
  useEffect(() => {
    getCookieOnServer();
  }, []);

  useEffect(() => {
    const handleUnload = async () => {
      localStorage.removeItem(AppAccessToken);
      await deleteProfileCookie();
    };

    window.addEventListener("pagehide", handleUnload);
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      window.removeEventListener("pagehide", handleUnload);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, []);

  const formik = useFormik<UpdateMeInput>({
    initialValues: userFormDefaultValues(profile as IUserFormSubmit),
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const { phoneNumber, email, ...restValues } = values;
      const form: UpdateMeInput = {
        ...restValues,
        ...(email && email.trim() !== "" ? { email } : {}),
        displayName: `${values.firstName} ${values.lastName}`,
        firstLoginAt: new Date().toISOString(),
        ...(isSocialLogin && phoneNumber && phoneNumber.trim() != "" ? { phoneNumber: values.phoneNumber } : {}),
      };

      const tokenFromLocal = localStorage.getItem(DATA_TOKEN)
        ? JSON.parse(localStorage.getItem(DATA_TOKEN) || "{}")
        : null;

      try {
        const token = tokenFromLocal?.accessToken || tokenFromLocal?.access_token;
        const result = await updateMe(token, form);

        if (!result.success) {
          toast.error(result.error || "Update failed");
          return;
        }

        if (result?.message) {
          toast.success(messages.CreateNewUserPage.label.create_account_successfully);
          await setProfileCookieOnServer({ ...profile, ...form });

          dispatch(
            authSlice.actions.setProfile({
              ...profile,
              ...form,
            } as AuthUser),
          );

          if (tokenFromLocal) {
            try {
              const currentToken = typeof tokenFromLocal === "string" ? JSON.parse(tokenFromLocal) : tokenFromLocal;
              const updatedToken = {
                ...currentToken,
                isNewUser: false,
              };
              // setAccessToken({
              //   access_token: tokenFromLocal?.accessToken || tokenFromLocal?.access_token,
              //   refresh_token: tokenFromLocal?.refreshToken || tokenFromLocal?.refresh_token,
              //   expires_in: tokenFromLocal?.expiresIn || tokenFromLocal?.expires_in,
              // });

              setCookieTokenOnServer(updatedToken);
            } catch (parseError) {
              console.error("Error parsing token:", parseError);
            }
          }

          localStorage.removeItem(DATA_TOKEN);
          localStorage.removeItem(LANGUAGE);

          setTimeout(() => {
            BProgress.start();
            router.push(HOME_PATH);
          }, 300);
        }
      } catch (error) {
        toast.error(getGraphQLErrorMessage(error as any));
      }
    },
  });

  useEffect(() => {
    if (profile?.phoneNumber) {
      let phoneNumber = profile.phoneNumber || "";
      if (phoneNumber.startsWith("+84")) {
        phoneNumber = "0" + phoneNumber.slice(3);
      }
      formik.setValues({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        email: profile.email || "",
        phoneNumber: phoneNumber,
      });
    }
  }, []);

  const preventCharacterInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    formik.setFieldValue(e.target.name, value);
  };

  const handleConfirmCancel = async () => {
    setCancelDialogOpen(false);
    dispatch(authSlice.actions.logout());
    await deleteProfileCookie();

    // if (isSocialLogin) {
    //   await signOut({
    //     redirect: true,
    //     callbackUrl: "/login",
    //   });
    // } else {
    //   BProgress.start();
    //   // router.push(LOGIN_PATH);
    // }
    BProgress.start();
    router.push(LOGIN_PATH);
  };

  return (
    <RightPanel>
      <ContentWrapper>
        <NxButton
          variant="outlined"
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            textTransform: "none",
            color: "black",
            padding: "6px 20px",
            lineHeight: "20px",
            height: "32px",
            minHeight: "32px",
            fontSize: "14px",
          }}
          onClick={() => setCancelDialogOpen(true)}
        >
          {messages.CreateNewUserPage.skip}
        </NxButton>
        <Box sx={{ py: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Image src="/images/create-your-account.svg" alt="Logo" width={250} height={250} />
          </Box>
          <StyledCreateAccountTitle>{messages.CreateNewUserPage.title}</StyledCreateAccountTitle>
          <form onSubmit={formik.handleSubmit}>
            <Stack spacing={3}>
              <NxInput
                formik={formik}
                name="firstName"
                label={messages.CreateNewUserPage.label.first_name}
                placeholder={messages.CreateNewUserPage.placeholder.first_name}
                labelColor="#777E90"
                bold
                required
              />
              <NxInput
                formik={formik}
                name="lastName"
                label={messages.CreateNewUserPage.label.last_name}
                placeholder={messages.CreateNewUserPage.placeholder.last_name}
                labelColor="#777E90"
                bold
                required
              />
              <NxInput
                formik={formik}
                name="email"
                label={messages.CreateNewUserPage.label.email}
                placeholder={messages.CreateNewUserPage.placeholder.email}
                labelColor="#777E90"
                bold
                required={isSocialLogin}
              />
              <NxInput
                formik={formik}
                name="phoneNumber"
                label={messages.CreateNewUserPage.label.phone_number}
                prefix="+84"
                placeholder={messages.CreateNewUserPage.placeholder.phone_number}
                disabled={profile?.phoneNumber ? true : false}
                labelColor="#777E90"
                bold
                onChange={preventCharacterInput}
              />
              <NxButton
                type="submit"
                variant="primary"
                fullWidth
                size="large"
                disabled={!formik.isValid}
                nxColor="white"
                nxBackgroundColor="#BB2649"
                sx={{ padding: "12px 24px", lineHeight: "24px", fontSize: "16px", fontWeight: 600 }}
              >
                {messages.CreateNewUserPage.button}
              </NxButton>
            </Stack>
          </form>
        </Box>
      </ContentWrapper>
      <NxDialog
        open={isCancelDialogOpen}
        onClose={() => setCancelDialogOpen(false)}
        onConfirm={handleConfirmCancel}
        icon={<WarningIcon active={false} width={52} height={52} />}
        title={messages.CreateNewUserPage.popup_close.title}
        confirmText={messages.CreateNewUserPage.popup_close.confirm}
        closeText={messages.CreateNewUserPage.popup_close.close}
      >
        <Typography sx={{ color: "#141718", fontSize: "14px", fontWeight: 400, lineHeight: "24px" }}>
          {messages.CreateNewUserPage.popup_close.description}
        </Typography>
      </NxDialog>
    </RightPanel>
  );
}
