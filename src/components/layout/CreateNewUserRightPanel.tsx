"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import { UpdateMeInput, UserSetting } from "@/data-access/generated/controller-types";
import { useUpdateMeMutation } from "@/features/auth/hooks/model";
import { AccessToken, setAccessToken } from "@/graphql/jwt/storage";
import useError from "@/hooks/useError";
import { Box, Button, CircularProgress, Stack, styled, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const RightPanel = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "70%",
  backgroundColor: "#ffffff",
  borderTopLeftRadius: theme.spacing(5),
  borderBottomLeftRadius: theme.spacing(5),
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    borderRadius: 0,
  },
}));

const ContentWrapper = styled(Box)(() => ({
  width: "65%",
}));

const BlackButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#1A1A1A",
  color: "#ffffff",
  padding: theme.spacing(1.5, 0),
  textTransform: "none",
  fontSize: "1rem",
  fontWeight: "600",
  borderRadius: "30px",
  marginTop: theme.spacing(2),
  "&:hover": {
    backgroundColor: "#333333",
  },
  "&:disabled": {
    backgroundColor: theme.palette.grey[300],
  },
}));

export default function CreateNewUserRightPanel({ accessToken }: { accessToken?: AccessToken }) {
  const router = useRouter();
  const { getGraphQLErrorMessage } = useError();

  const [updateMe, { loading }] = useUpdateMeMutation();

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

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleCreateAccount = async () => {
    // Kiểm tra dữ liệu đầu vào
    if (!formState.firstName || !formState.lastName || !formState.email) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const settings: UserSetting = {
      language: "vi",
      notificationEnabled: true,
    };

    const form: UpdateMeInput = {
      firstName: formState.firstName,
      lastName: formState.lastName,
      email: formState.email,
      phoneNumber: formState.phoneNumber || "",
      avatarUrl: "https://123.png",
      firstLoginAt: new Date().toISOString(),
      settings: settings,
    };

    console.log("form", form);

    try {
      console.log("gọi updateMe");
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

  return (
    <RightPanel>
      <ContentWrapper>
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", textAlign: "center", mb: 5 }}>
            Create your account
          </Typography>

          <Stack spacing={3}>
            <TextField
              fullWidth
              id="first-name"
              name="firstName"
              label="First name"
              placeholder="Enter first name"
              variant="outlined"
              value={formState.firstName}
              onChange={handleInputChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              id="last-name"
              name="lastName"
              label="Last name"
              placeholder="Enter last name"
              variant="outlined"
              value={formState.lastName}
              onChange={handleInputChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Email"
              type="email"
              placeholder="Enter email"
              variant="outlined"
              value={formState.email}
              onChange={handleInputChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              id="phone-number"
              name="phoneNumber"
              label="Phone number"
              placeholder="Enter phone number"
              variant="outlined"
              value={formState.phoneNumber}
              onChange={handleInputChange}
              disabled={loading}
            />
            <BlackButton fullWidth variant="contained" size="large" onClick={handleCreateAccount} disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "Create account"}
            </BlackButton>
          </Stack>
        </Box>
      </ContentWrapper>
    </RightPanel>
  );
}
