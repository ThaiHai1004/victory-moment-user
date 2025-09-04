"use client";

import AuthRightPanel from "@/features/auth/components/AuthRightPanel";
import { Box, styled } from "@mui/material";

import AuthLeftPanel from "../../features/auth/components/AuthLeftPanel";
import { useLocale } from "next-intl";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { useState } from "react";
import { END_POINT_VERIFY_OTP } from "@/types/auth/api";
import { setCookie } from "cookies-next/client";
import { CookiesKey } from "@/types/models";
import { ENV_PROD } from "@/types/auth/auth";
import { setCookieTokenOnServer, setProfileCookieOnServer } from "@/app/actions";
import { setAccessToken } from "@/graphql/jwt/storage";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function Login() {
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
        await setProfileCookieOnServer(profile);
        setLoading(false);
        setTimeout(() => {
          // router.push(`/`);
          data.isNewUser ? router.push(`/create-new-user`) : router.push(`/`);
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

  const WrapperLogin = styled(Box)(({ theme }) => {
    return {
      display: "flex",
      height: "100vh",
      backgroundColor: "#ffffff",
      [theme.breakpoints.down("sm")]: {
        backgroundColor: "#ffffff",
      },
    };
  });

  return (
    // Resolve Hydration failed because the initial UI does not match what was rendered on the server
    <div>
      <WrapperLogin>
        {!isOtp && <AuthLeftPanel />}
        <AuthRightPanel
          isOtp={isOtp}
          loading={loading}
          phone={phone}
          handleSetOtp={handleSetOtp}
          setLoading={setLoading}
          setPhone={handleSetPhone}
          verifyOTP={verifyOTP}
        />
        {/* <AuthLeftPanel /> */}
        {/* <AuthRightPanel /> */}
        {/* <VerificationCode /> */}
      </WrapperLogin>
    </div>
  );
}
