"use client";

import { getProfileCookieOnServer, getTokenCookieOnServer, setProfileCookieOnServer } from "@/app/actions";
import { UpdateMeInput, UserSetting } from "@/data-access/generated/controller-types";
import { useUpdateMeMutation } from "@/features/auth/hooks/model";
import { AccessToken, setAccessToken } from "@/graphql/jwt/storage";
import useError from "@/hooks/useError";
import { Box, Button, CircularProgress, Stack, styled, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { InputRounded } from "../common/InputRounded";
import Image from "next/image";
import NxButton from "../common/NxButton";
import NxDialog from "../common/NxDialog";
import WarningIcon from "../icon/WarningIcon";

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

export default function CreateNewUserRightPanel({ accessToken }: { accessToken?: AccessToken }) {
  const router = useRouter();
  const { getGraphQLErrorMessage } = useError();
  const [isCancelDialogOpen, setCancelDialogOpen] = useState(false);

  const [updateMe, { loading }] = useUpdateMeMutation();

  const isSocialLogin = accessToken?.authMethod !== "local";
  useEffect(() => {
    const fetchProfile = async () => {
      if (!isSocialLogin) {
        const profile = await getProfileCookieOnServer();
        if (profile) {
          setFormState((prevState) => ({
            ...prevState,
            firstName: profile.firstName || "",
            lastName: profile.lastName || "",
            email: profile.email || "",
            phoneNumber: profile.phoneNumber || "",
          }));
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

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });

  const handleCreateAccount = async () => {
    if (!formState.firstName || !formState.lastName || !formState.email) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const form: UpdateMeInput = {
      firstName: formState.firstName,
      lastName: formState.lastName,
      email: formState.email,
      firstLoginAt: new Date().toISOString(),
    };

    console.log("form", form);

    try {
      const result = await updateMe({
        variables: {
          form: form,
        },
      });

      if (result.data?.updateMe?.message) {
        toast.success(result.data.updateMe.message);
        setProfileCookieOnServer(form);
        router.push("/");
      }
    } catch (error) {
      console.log("error", error);

      toast.error(getGraphQLErrorMessage(error as any));
    }
  };

  const handleInputChange = (field: keyof typeof formState) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setFormState((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleConfirmCancel = () => {
    setCancelDialogOpen(false);
    router.push("/");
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
            <Image src="/images/create-your-account.svg" alt="Logo" width={200} height={200} />
          </Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", textAlign: "center", mb: 3 }}>
            Create your account
          </Typography>

          <Stack spacing={3}>
            <InputRounded
              label="First name"
              placeholder="Enter first name"
              value={formState.firstName}
              onChange={handleInputChange("firstName")}
            />
            <InputRounded
              label="Last name"
              placeholder="Enter last name"
              value={formState.lastName}
              onChange={handleInputChange("lastName")}
            />
            <InputRounded
              label="Email"
              placeholder="Enter email"
              value={formState.email}
              onChange={handleInputChange("email")}
            />
            <InputRounded
              label="Phone number"
              placeholder="Enter phone number"
              value={formState.phoneNumber}
              onChange={handleInputChange("phoneNumber")}
              disabled={!isSocialLogin}
            />
            <NxButton
              variant="primary"
              fullWidth
              size="large"
              onClick={handleCreateAccount}
              disabled={loading}
              nxColor="white"
              nxBackgroundColor="#BB2649"
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Create account"}
            </NxButton>
          </Stack>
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
