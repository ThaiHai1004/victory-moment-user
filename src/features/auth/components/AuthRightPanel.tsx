"use client";

import Loading from "@/components/common/Loading";
import { Box, Divider, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import PhoneLoginForm from "./PhoneLoginForm";
import SocialLoginButtons from "./SocialLoginButtons";
import VerificationCode from "./VerificationCode";

const RightPanel = styled(Box, { shouldForwardProp: (prop) => prop !== "isOtp" })<{ isOtp?: boolean }>(
  ({ theme, isOtp }) => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: isOtp ? "100%" : "50%",
    backgroundColor: "#ffffff",
    borderTopLeftRadius: theme.spacing(5),
    borderBottomLeftRadius: theme.spacing(5),
    [theme.breakpoints.down("sm")]: {
      width: "100%",
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
  }),
);

const ContentWrapper = styled("div")(() => ({
  width: "90%",
}));

const BoxLoading = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  zIndex: 1,
  width: "45%",
  height: "-webkit-fill-available",
  top: 0,
  marginTop: "-250px",
}));

interface AuthRightPanelProps {
  isOtp: boolean;
  loading: boolean;
  phone: string;
  handleSetOtp: () => void;
  setLoading: (value: boolean) => void;
  setPhone: (value: string) => void;
  verifyOTP: (otpCode: string) => Promise<void>;
}

export default function AuthRightPanel({
  isOtp,
  loading,
  phone,
  handleSetOtp,
  setLoading,
  setPhone,
  verifyOTP,
}: AuthRightPanelProps) {
  return (
    <RightPanel isOtp={isOtp}>
      {loading ? (
        <BoxLoading>
          <Loading loading />
        </BoxLoading>
      ) : (
        <></>
      )}
      {isOtp ? (
        <Box width="100%" display="flex" justifyContent="center" alignItems="center">
          <VerificationCode phoneValue={phone} handleVerifyOTP={verifyOTP} />
        </Box>
      ) : (
        <ContentWrapper>
          <Box sx={{ display: { xs: "block", sm: "none" }, textAlign: "center", mb: 2 }}>
            <Image src="/images/login-illustration1.svg" alt="Login Illustration" width={300} height={200} />
          </Box>
          <Box textAlign="center" mb={3}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Welcome to <br />
              Victory Moments
            </Typography>
            <Typography variant="body1" mb={4} sx={{ color: "#777E90" }}>
              Save and share your victory moments
            </Typography>
          </Box>
          <PhoneLoginForm handleSetOtp={handleSetOtp} setLoading={setLoading} setPhone={setPhone} />

          <Box width="100%">
            <Divider sx={{ my: 2, color: "#777E90" }}>or continue with</Divider>
          </Box>

          <SocialLoginButtons />

          <Typography variant="body2" color="text.secondary" mt={2} textAlign="center">
            If you sign up,{" "}
            <a style={{ color: "#0065FF" }} href="#">
              Term & Conditions
            </a>{" "}
            and{" "}
            <a style={{ color: "#0065FF" }} href="#">
              Privacy Policy
            </a>{" "}
            apply.
          </Typography>
        </ContentWrapper>
      )}
    </RightPanel>
  );
}
