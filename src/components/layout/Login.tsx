"use client";

import AuthRightPanel from "@/features/auth/components/AuthRightPanel";
import { styled } from "@mui/material";

import { setCookieTokenOnServer, setProfileCookieOnServer } from "@/app/actions";
import { useAuthenticate } from "@/features/auth/hooks/useAuthentication";
import { setAccessToken } from "@/graphql/jwt/storage";
import { END_POINT_VERIFY_OTP } from "@/types/auth/api";
import { ENV_PROD } from "@/types/auth/auth";
import { CookiesKey } from "@/types/models";
import { setCookie } from "cookies-next/client";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import AuthLeftPanel from "../../features/auth/components/AuthLeftPanel";
import { BProgress } from "@bprogress/core";
import { useDispatch } from "react-redux";
import { AuthUser } from "@/store/types";
import authSlice from "@/features/auth/authSlice";
import NxButton from "../common/NxButton";

const WrapperLogin = styled("div")(({ theme }) => {
  return {
    display: "flex",
    height: "100vh",
    backgroundColor: "#ffffff",
    [theme.breakpoints.down("sm")]: {
      backgroundColor: "#ffffff",
    },
  };
});

export default function Login() {
  const router = useRouter();
  const locale = useLocale();
  const { authenticate } = useAuthenticate();
  const dispatch = useDispatch();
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
        // setCookie(
        //   CookiesKey.AccessToken,
        //   {
        //     access_token: data.accessToken,
        //     refresh_token: data.refreshToken,
        //     expires_in: data.expiresIn,
        //     expiry: new Date().getTime() + (data.expires_in ?? 60) * 1000,
        //   },
        //   {
        //     ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
        //       ? {
        //           httpOnly: true,
        //           sameSite: "lax",
        //         }
        //       : {}),
        //     expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        //   },
        // );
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
        await setAccessToken({
          access_token: data.accessToken,
          refresh_token: data.refreshToken,
          expires_in: data.expiresIn,
        });
        const profile = await authenticate();
        // dispatch(authSlice.actions.setProfile(profile as AuthUser));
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
        if (data.isNewUser === false) {
          await setCookieTokenOnServer(data);
          await setProfileCookieOnServer(profile);
        }
        localStorage.setItem("dataToken", JSON.stringify(data));
        setLoading(false);
        setTimeout(() => {
          // router.push(`/`);
          BProgress.start();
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

  return (
    <div>
      <WrapperLogin>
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
          onClick={() => {
            BProgress.start();
            router.push("/");
          }}
        >
          Skip
        </NxButton>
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
      </WrapperLogin>
    </div>
  );
}
