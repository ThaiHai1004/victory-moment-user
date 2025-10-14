"use client";

import AuthRightPanel from "@/features/auth/components/AuthRightPanel";
import { Box, styled } from "@mui/material";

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
import { useDispatch, useSelector } from "react-redux";
import { AuthUser } from "@/store/types";
import authSlice from "@/features/auth/authSlice";
import NxButton from "../common/NxButton";
import messagesEn from "../../../messages/en.json";
import messagesVi from "../../../messages/vn.json";
import LanguageSwitcher from "../common/LanguageSwitcher";
import { RootState } from "@/store/store";
import { useUpdateMeMutation } from "@/features/settings/hooks/model";
import useError from "@/hooks/useError";
import { LANGUAGE } from "@/utils/constant";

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
  // const locale = useLocale();
  const { authenticate } = useAuthenticate();
  const dispatch = useDispatch();
  const [isOtp, setIsOtp] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>("");
  const [locale, setLocale] = useState("en");
  const [language, setLanguage] = useState(locale === "vi");
  const [langLoading, setLangLoading] = useState(false);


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
          BProgress.start();
          if(data.isNewUser) {
            router.push(`/create-new-user`);
          }else{
            localStorage.removeItem("language");
            router.push(`/`);
          }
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


  const messages = locale === "vi" ? messagesVi : messagesEn;

  const handleLanguageChange = (value: boolean) => {
    setLanguage(value);
    setLangLoading(true);
    const newLocale = value ? "vi" : "en";
    localStorage.setItem(LANGUAGE, newLocale);
    setLocale(newLocale); 
    setLangLoading(false);
  };

  return (
    <div>
      <WrapperLogin>
        <Box sx={{ position: "absolute", top: 16, left: 16, zIndex: 10 }}>
          <LanguageSwitcher value={language} setValue={handleLanguageChange} isChange={false} loading={langLoading} />
        </Box>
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
          {messages.LoginPage.skip}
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
          messages={messages}
          locale={locale}
        />
      </WrapperLogin>
    </div>
  );
}
