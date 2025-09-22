"use client";

import {
  deleteProfileCookie,
  getProfileCookieOnServer,
  getTokenCookieOnServer,
  setCookieTokenOnServer,
  setProfileCookieOnServer,
} from "@/app/actions";
import { UpdateMeInput } from "@/data-access/generated/controller-types";
import authSlice from "@/features/auth/authSlice";
import { useUpdateMeMutation } from "@/features/auth/hooks/model";
import { AccessToken, setAccessToken } from "@/graphql/jwt/storage";
import useError from "@/hooks/useError";
import { Box, CircularProgress, Stack, styled, Typography } from "@mui/material";
import { useFormik } from "formik";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import * as Yup from "yup";
import NxButton from "../common/NxButton";
import NxDialog from "../common/NxDialog";
import NxInput from "../common/NxInput";
import WarningIcon from "../icon/WarningIcon";
import { RootState } from "@/store/store";
import { BProgress } from "@bprogress/core";
import { AuthUser } from "@/store/types";
import { updateMe } from "@/utils/authApi";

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
  phoneNumber: Yup.string(),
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

  useEffect(() => {
    localStorage.removeItem("app-access-token");
  }, []);

  const isSocialLogin = accessToken?.authMethod !== "local";

  const formik = useFormik<UpdateMeInput>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: profile?.phoneNumber || "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const { phoneNumber, ...restValues } = values;
      const form: UpdateMeInput = {
        ...restValues,
        displayName: `${values.firstName} ${values.lastName}`,
        firstLoginAt: new Date().toISOString(),
      };
      // form.phoneNumber = profile?.phoneNumber || "";
      const tokenFromLocal = localStorage.getItem("dataToken")
        ? JSON.parse(localStorage.getItem("dataToken") || "{}")
        : null;
      try {
        const result = await updateMe(tokenFromLocal.accessToken, form);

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
              setCookieTokenOnServer(updatedToken);
              await setAccessToken({
                access_token: tokenFromLocal.accessToken,
                refresh_token: tokenFromLocal.refreshToken,
                expires_in: tokenFromLocal.expiresIn,
              });
            } catch (parseError) {
              console.error("Error parsing token:", parseError);
            }
          }

          localStorage.removeItem("dataToken");

          setTimeout(() => {
            BProgress.start();
            router.push("/");
          }, 300);
        }
      } catch (error) {
        toast.error(getGraphQLErrorMessage(error as any));
      }
    },
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!isSocialLogin) {
        const profile = await getProfileCookieOnServer();

        if (profile) {
          formik.setValues({
            firstName: profile.firstName || "",
            lastName: profile.lastName || "",
            email: profile.email || "",
            phoneNumber: profile.phoneNumber || "",
          });
        }
      }
    };

    fetchProfile();
  }, [isSocialLogin]);

  // useEffect(() => {
  //   if (accessToken) {
  //     setAccessToken(accessToken);
  //   }
  // }, [accessToken]);

  const handleConfirmCancel = async () => {
    setCancelDialogOpen(false);
    dispatch(authSlice.actions.logout());
    await deleteProfileCookie();

    if (isSocialLogin) {
      await signOut({
        redirect: true,
        callbackUrl: "/login",
      });
    } else {
      BProgress.start();
      router.push("/login");
    }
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
              />
              <NxInput
                formik={formik}
                name="lastName"
                label="Last name"
                placeholder="Enter last name"
                labelColor="#777E90"
                bold
              />
              <NxInput formik={formik} name="email" label="Email" placeholder="Enter email" labelColor="#777E90" bold />
              <NxInput
                formik={formik}
                name="phoneNumber"
                label="Phone number"
                placeholder="Enter phone number"
                disabled={profile?.phoneNumber ? true : false}
                labelColor="#777E90"
                bold
              />
              <NxButton
                type="submit"
                variant="primary"
                fullWidth
                size="large"
                // disabled={loading || !formik.isValid || !formik.dirty}
                nxColor="white"
                nxBackgroundColor="#BB2649"
                sx={{ padding: "12px 24px", lineHeight: "24px", fontSize: "16px", fontWeight: 600 }}
              >
                {/* {loading ? <CircularProgress size={24} color="inherit" /> : "Create account"} */}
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
