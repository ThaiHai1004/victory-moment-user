"use client";

import { Box, Divider, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";

import { setCookieTokenOnServer, setProfileCookieOnServer } from "@/app/actions";
import Loading from "@/components/common/Loading";
import { setAccessToken } from "@/graphql/jwt/storage";
import { END_POINT_VERIFY_OTP } from "@/types/auth/api";
import { ENV_PROD } from "@/types/auth/auth";
import { CookiesKey } from "@/types/models";
import { setCookie } from "cookies-next/client";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { useAuthenticate } from "../hooks/useAuthentication";
import PhoneLoginForm from "./PhoneLoginForm";
import SocialLoginButtons from "./SocialLoginButtons";
import VerificationCode from "./VerificationCode";

const RightPanel = styled(Box)(({ theme }) => ({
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
  },
}));

const ContentWrapper = styled(Box)(() => ({
  width: "65%",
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

export default function AuthRightPanel() {
  const router = useRouter();
  const locale = useLocale();
  const { authenticate } = useAuthenticate();

  const [isOtp, setIsOtp] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>("");

  const handleSetOtp = () => {
    setIsOtp((prev) => !prev);
  };

  const handleSetPhone = (value: string) => {
    setPhone(value);
  };

  const verifyOTP = async (otpCode: string) => {
    setLoading(true);
    try {
      const result = await fetch(END_POINT_VERIFY_OTP, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phoneNumber: phone, otp: otpCode }),
      });
      const data = await result.json();
      if (result.status === 200) {
        setCookie(
          CookiesKey.AccessToken,
          {
            access_token: data.accessToken,
            refresh_token: data.refreshToken,
            expires_in: data.expiresIn,
          },
          {
            ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
              ? {
                  httpOnly: true,
                  sameSite: "lax",
                }
              : {}),
            expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          },
        );
        // const cookieResponse = await fetch('/api/auth/set-token', {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify(data),
        // });

        // if (!cookieResponse.ok) {
        //   throw new Error('Failed to set authentication cookie');
        // }
        const handleToken = await setCookieTokenOnServer(data);
        console.log("handleToken ===>", handleToken);
        await setAccessToken({
          access_token: data.accessToken,
          refresh_token: data.refreshToken,
          expires_in: data.expiresIn,
        });
        const profile = await authenticate();
        // const cookieResponse = await fetch('api/set-cookies', {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify({
        //     value: {
        //       access_token: data.accessToken,
        //       refresh_token: data.refreshToken,
        //       expires_in: data.expiresIn,
        //     },
        //     profile: profile,
        //   }),
        // });
        // if (!cookieResponse.ok) {
        //   // Read the response as text to see the HTML error page
        //   const errorText = await cookieResponse.text();
        //   console.error('API call failed with status:', cookieResponse.status, errorText);
        //   throw new Error(`Server returned an error: ${cookieResponse.status}`);
        // }

        // Now you can safely parse the JSON
        // const result = await cookieResponse.json();
        console.log(result);
        const handleProfile = await setProfileCookieOnServer(profile);
        setLoading(false);
        setTimeout(() => {
          router.push(`/`);
        }, 300);

        return;
      }

      setLoading(false);
      toast.error(data.message);
    } catch (error) {
      setLoading(false);
      toast.error((error as Error).message);
    }
  };

  return (
    <RightPanel>
      {loading ? (
        <BoxLoading>
          <Loading loading />
        </BoxLoading>
      ) : (
        <></>
      )}
      {isOtp ? (
        <VerificationCode phoneValue={phone} handleVerifyOTP={verifyOTP} />
      ) : (
        <ContentWrapper>
          <Box textAlign="center" mb={3}>
            <Image src="/images/logo.png" alt="Logo" width={48} height={48} />
          </Box>

          <PhoneLoginForm handleSetOtp={handleSetOtp} setLoading={setLoading} setPhone={handleSetPhone} />

          <Box width="100%">
            <Divider sx={{ my: 2, color: "#777E90" }}>or</Divider>
          </Box>

          <SocialLoginButtons />

          <Typography variant="body2" color="text.secondary" mt={2} textAlign="center">
            If you sign up, <a href="#">Term & Conditions</a> and <a href="#">Privacy Policy</a> apply.
          </Typography>
        </ContentWrapper>
      )}
    </RightPanel>
  );
}
