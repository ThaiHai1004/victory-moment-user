"use client";

import Loading from "@/components/common/Loading";
import theme from "@/utils/theme";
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
    [theme.breakpoints.down("md")]: {
      width: "100%",
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
  }),
);

const ContentWrapper = styled("div")(() => ({
  width: "70%",
  display: "flex",
  flexDirection: "column",
  gap: "24px",
  [theme.breakpoints.between("sm", "md")]: {
    width: "70%",
  },
  [theme.breakpoints.down("sm")]: {
    width: "90%",
  },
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

const StyledTitle = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "32px",
  lineHeight: "40px",
  textAlign: "center",
  color: "#141718",
  fontStyle: "bold",
  marginBottom: "0px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "36px",
  },
}));

const StyledSubTitle = styled(Typography)(() => ({
  fontFamily: "SF Pro Text, Inter, Arial, sans-serif",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "24px",
  letterSpacing: "0px",
  textAlign: "center",
  color: "#777E90",
  verticalAlign: "middle",
}));

const StyledImageMobile = styled(Box)(({ theme }) => ({
  display: "block",
  textAlign: "center",
  marginBottom: theme.spacing(3),
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

const StyledLink = styled("a")(() => ({
  color: "#0065FF",
  textDecoration: "none",
  cursor: "pointer",
}));

interface AuthRightPanelProps {
  isOtp: boolean;
  loading: boolean;
  phone: string;
  handleSetOtp: () => void;
  setLoading: (value: boolean) => void;
  setPhone: (value: string) => void;
  verifyOTP: (otpCode: string) => Promise<void>;
  messages: any;
  locale?: string;
}

export default function AuthRightPanel({
  isOtp,
  loading,
  phone,
  handleSetOtp,
  setLoading,
  setPhone,
  verifyOTP,
  messages,
  locale,
}: AuthRightPanelProps) {
  return (
    <RightPanel isOtp={isOtp}>
      {loading ? (
        <BoxLoading>
          <Loading />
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
          <StyledImageMobile>
            <Image src="/images/login-illustration1.svg" alt="Login Illustration" width={315} height={200} />
          </StyledImageMobile>
          <Box textAlign="center" sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            <StyledTitle gutterBottom>
              {messages.LoginPage.title_above} <br />
              {messages.LoginPage.title_below}
            </StyledTitle>
            <StyledSubTitle>{messages.LoginPage.subTitle}</StyledSubTitle>
          </Box>
          {/* <PhoneLoginForm handleSetOtp={handleSetOtp} setLoading={setLoading} setPhone={setPhone} /> */}

          {/* <Box width="100%">
            <Divider sx={{ color: "#777E90" }}>or continue with</Divider>
          </Box> */}

          <SocialLoginButtons locale={locale || "en"} />

          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ fontSize: "12px" }}>
            {messages.LoginPage.signup_note.split("{term}")[0]}
            <StyledLink href="https://victorymoments.com/policies">{messages.LoginPage.term_conditions}</StyledLink>
            {messages.LoginPage.signup_note.split("{term}")[1].split("{privacy}")[0]}
            <StyledLink href="https://victorymoments.com/policies">{messages.LoginPage.privacy_policy}</StyledLink>
            {messages.LoginPage.signup_note.split("{privacy}")[1]}
          </Typography>
        </ContentWrapper>
      )}
    </RightPanel>
  );
}
