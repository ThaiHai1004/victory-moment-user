"use client";

import { deleteProfileCookie, getProfileCookieOnServer, setProfileCookieOnServer } from "@/app/actions";
import { UpdateMeInput, UserSetting } from "@/data-access/generated/controller-types";
import { useUpdateMeMutation } from "@/features/auth/hooks/model";
import { AccessToken, setAccessToken } from "@/graphql/jwt/storage";
import useError from "@/hooks/useError";
import { Box, Button, CircularProgress, Stack, styled, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Image from "next/image";
import NxButton from "../common/NxButton";
import NxDialog from "../common/NxDialog";
import WarningIcon from "../icon/WarningIcon";
import * as Yup from "yup";
import { useFormik } from "formik";
import NxInput from "../common/NxInput";
import { signOut } from "next-auth/react";
import { useDispatch } from "react-redux";
import authSlice from "@/features/auth/authSlice";

const RightPanel = styled(Box)(({ theme }) => ({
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

const ContentWrapper = styled(Box)(({ theme }) => ({
  alignItems: "center",
  width: "30%",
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

export default function CreateNewUserRightPanel({ accessToken }: { accessToken?: AccessToken }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { getGraphQLErrorMessage } = useError();
  const [isCancelDialogOpen, setCancelDialogOpen] = useState(false);

  const [updateMe, { loading }] = useUpdateMeMutation();

  const isSocialLogin = accessToken?.authMethod !== "local";

  const formik = useFormik<UpdateMeInput>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const { phoneNumber, ...restValues } = values;
      const form: UpdateMeInput = {
        ...restValues,
        firstLoginAt: new Date().toISOString(),
      };
      if (isSocialLogin) {
        form.phoneNumber = phoneNumber;
      }

      try {
        const result = await updateMe({
          variables: {
            form: form,
          },
        });

        if (result.data?.updateMe?.message) {
          toast.success(result.data.updateMe.message);
          await setProfileCookieOnServer(form);
          router.push("/");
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

  useEffect(() => {
    if (accessToken) {
      setAccessToken(accessToken);
    }
  }, [accessToken]);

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
          }}
          onClick={() => setCancelDialogOpen(true)}
        >
          Close
        </NxButton>
        <Box>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Image src="/images/create-your-account.svg" alt="Logo" width={150} height={150} />
          </Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", textAlign: "center", mb: 3 }}>
            Create your account
          </Typography>
          <form onSubmit={formik.handleSubmit}>
            <Stack spacing={1}>
              <NxInput
                formik={formik}
                name="firstName"
                label="First name"
                placeholder="Enter first name"
                labelColor="#777E90"
              />
              <NxInput
                formik={formik}
                name="lastName"
                label="Last name"
                placeholder="Enter last name"
                labelColor="#777E90"
              />
              <NxInput formik={formik} name="email" label="Email" placeholder="Enter email" labelColor="#777E90" />
              <NxInput
                formik={formik}
                name="phoneNumber"
                label="Phone number"
                placeholder="Enter phone number"
                disabled={!isSocialLogin}
                labelColor="#777E90"
              />
              <NxButton
                type="submit"
                variant="primary"
                fullWidth
                size="large"
                disabled={loading || !formik.isValid || !formik.dirty}
                nxColor="white"
                nxBackgroundColor="#BB2649"
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Create account"}
              </NxButton>
            </Stack>
          </form>
        </Box>
      </ContentWrapper>
      <NxDialog
        open={isCancelDialogOpen}
        onClose={() => setCancelDialogOpen(false)}
        onConfim={handleConfirmCancel}
        icon={<WarningIcon active={false} width={100} height={100} />}
        title="Cancel Account Creation?"
        confirmText="Confirm"
        closeText="Close"
      >
        <Typography>
          You're just a step away from sharing your victory moments. Are you sure you want to stop now?
        </Typography>
      </NxDialog>
    </RightPanel>
  );
}
