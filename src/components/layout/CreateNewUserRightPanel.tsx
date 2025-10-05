"use client";

import {
  deleteProfileCookie,
  getTokenCookieOnServer,
  setCookieTokenOnServer,
  setProfileCookieOnServer,
} from "@/app/actions";
import { UpdateMeInput } from "@/data-access/generated/controller-types";
import authSlice from "@/features/auth/authSlice";
import { AccessToken, AppAccessToken, setAccessToken } from "@/graphql/jwt/storage";
import useError from "@/hooks/useError";
import { RootState } from "@/store/store";
import { AuthUser } from "@/store/types";
import { updateMe } from "@/utils/authApi";
import { DATA_TOKEN, HOME_PATH, LOGIN_PATH } from "@/utils/constant";
import { BProgress } from "@bprogress/core";
import { Box, Stack, styled, Typography } from "@mui/material";
import { useFormik } from "formik";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import * as Yup from "yup";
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

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  phoneNumber: Yup.string()
    .matches(/^0\d{9}$/, "Invalid phone number (must be a Vietnamese number: 10 digits, starting with 0)")
    .optional(),
});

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

  const DRAFT_KEY = "__create_user_draft__";
  const initializedRef = useRef(false);
  const [initialFormValues, setInitialFormValues] = useState<UpdateMeInput>({
    firstName: profile?.firstName || "",
    lastName: profile?.lastName || "",
    email: profile?.email || "",
    phoneNumber: profile?.phoneNumber || "",
  });
  const [isPhoneLocked, setIsPhoneLocked] = useState(false);
  

  const getCookieOnServer = async () => {
    const cookie = await getTokenCookieOnServer();
    if (cookie?.access_token && cookie?.authMethod !== "local") {
      localStorage.setItem("dataToken", JSON.stringify(cookie));
      deleteProfileCookie();
    }
  };
  useEffect(() => {
    getCookieOnServer();
  }, []);

  useEffect(() => {
    const handleUnload = () => {
      localStorage.removeItem(AppAccessToken);
    };

    window.addEventListener("pagehide", handleUnload);
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      window.removeEventListener("pagehide", handleUnload);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, []);

  useEffect(() => {
    if (initializedRef.current) return;

    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UpdateMeInput;
        setInitialFormValues(parsed);
        setIsPhoneLocked(!!parsed.phoneNumber);
        initializedRef.current = true;
        return;
      }
    } catch {}

    if (profile) {
      let phoneNumber = profile.phoneNumber || "";
      if (phoneNumber.startsWith("+84")) {
        phoneNumber = "0" + phoneNumber.slice(3);
      }
      const snap: UpdateMeInput = {
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        email: profile.email || "",
        phoneNumber,
      };
      setInitialFormValues(snap);
      setIsPhoneLocked(!!profile.phoneNumber);
      localStorage.setItem(DRAFT_KEY, JSON.stringify(snap));
      
      initializedRef.current = true;
    }
  }, [profile]);

  // const isSocialLogin = profile?.phoneNumber ? false : true;
  const isSocialLogin = isPhoneLocked ? false : !profile?.phoneNumber;

  const formik = useFormik<UpdateMeInput>({
    initialValues: initialFormValues,
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const { phoneNumber, ...restValues } = values;
      const form: UpdateMeInput = {
        ...restValues,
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
          toast.success(result.message);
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
              setAccessToken({
                access_token: tokenFromLocal?.accessToken || tokenFromLocal?.access_token,
                refresh_token: tokenFromLocal?.refreshToken || tokenFromLocal?.refresh_token,
                expires_in: tokenFromLocal?.expiresIn || tokenFromLocal?.expires_in,
              });
              setCookieTokenOnServer(updatedToken);
            } catch (parseError) {
              console.error("Error parsing token:", parseError);
            }
          }

          localStorage.removeItem(DATA_TOKEN);
          localStorage.removeItem(DRAFT_KEY); 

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
    if (!initializedRef.current) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formik.values));
    } catch {}
  }, [formik.values]);

  // useEffect(() => {
  //   if (profile?.phoneNumber) {
  //     let phoneNumber = profile.phoneNumber || "";
  //     if (phoneNumber.startsWith("+84")) {
  //       phoneNumber = "0" + phoneNumber.slice(3);
  //     }
  //     formik.setValues({
  //       firstName: profile.firstName || "",
  //       lastName: profile.lastName || "",
  //       email: profile.email || "",
  //       phoneNumber: phoneNumber,
  //     });
  //   }
  // }, []);

  // useEffect(() => {
  //   if (accessToken) {
  //     setAccessToken(accessToken);
  //   }
  // }, [accessToken]);

  const handleConfirmCancel = async () => {
    setCancelDialogOpen(false);
    dispatch(authSlice.actions.logout());
    await deleteProfileCookie();
    localStorage.removeItem(DRAFT_KEY);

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
          Close
        </NxButton>
        <Box sx={{ py: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Image src="/images/create-your-account.svg" alt="Logo" width={250} height={250} />
          </Box>
          <StyledCreateAccountTitle>Create your account</StyledCreateAccountTitle>
          <form onSubmit={formik.handleSubmit}>
            <Stack spacing={3}>
              <NxInput
                formik={formik}
                name="firstName"
                label="First name"
                placeholder="Enter first name"
                labelColor="#777E90"
                bold
                required
              />
              <NxInput
                formik={formik}
                name="lastName"
                label="Last name"
                placeholder="Enter last name"
                labelColor="#777E90"
                bold
                required
              />
              <NxInput
                formik={formik}
                name="email"
                label="Email"
                placeholder="Enter email"
                labelColor="#777E90"
                bold
                required
              />
              <NxInput
                formik={formik}
                name="phoneNumber"
                label="Phone number"
                placeholder="Enter phone number"
                // disabled={profile?.phoneNumber ? true : false}
                disabled={isPhoneLocked}
                labelColor="#777E90"
                bold
              />
              <NxButton
                type="submit"
                variant="primary"
                fullWidth
                size="large"
                disabled={!(formik.isValid && formik.dirty)}
                nxColor="white"
                nxBackgroundColor="#BB2649"
                sx={{ padding: "12px 24px", lineHeight: "24px", fontSize: "16px", fontWeight: 600 }}
              >
                Create account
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
        title="Cancel Account Creation?"
        confirmText="Confirm"
        closeText="Close"
      >
        <Typography sx={{ color: "#141718", fontSize: "14px", fontWeight: 400, lineHeight: "24px" }}>
          You're just a step away from sharing your victory moments. Are you sure you want to stop now?
        </Typography>
      </NxDialog>
    </RightPanel>
  );
}
