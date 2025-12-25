"use client";

import { setLocaleCookieOnServer } from "@/app/actions";
import { Stack } from "@mui/material";
import { signIn, useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import NxButton from "../../../components/common/NxButton";

interface SocialLoginButtonsProps {
  locale?: string;
}

export default function SocialLoginButtons({ locale = "en" }: SocialLoginButtonsProps) {
  const { data: session } = useSession();
  const searchParams = useSearchParams();

  const handleSocialLogin = async (provider: string) => {
    await setLocaleCookieOnServer(locale);
    const callbackUrl = searchParams.get("callbackUrl");
    callbackUrl ? await signIn(provider, { callbackUrl }) : await signIn(provider);
  };

  return (
    <Stack direction="row" spacing={2} justifyContent="center">
      <NxButton variant="social" socialProvider="facebook" onClick={() => handleSocialLogin("facebook")} size="large">
        Facebook
      </NxButton>

      <NxButton
        variant="social"
        socialProvider="linkedin"
        // fullWidth
        onClick={() => handleSocialLogin("linkedin")}
        size="large"
        sx={{ py: 1.5 }}
      >
        LinkedIn
      </NxButton>

      <NxButton
        variant="social"
        socialProvider="google"
        // fullWidth
        // onClick={() =>
        //   signIn("google", {
        //     callbackUrl: "/",
        //   })
        // }
        onClick={() => handleSocialLogin("google")}
        size="large"
        sx={{ py: 1.5 }}
      >
        Google
      </NxButton>
      {/* <NxButton
        variant="social"
        socialProvider="apple"
        // fullWidth
        // onClick={() =>
        //   signIn("google", {
        //     callbackUrl: "/",
        //   })
        // }
        onClick={() => signIn("apple")}
        size="large"
        sx={{ py: 1.5 }}
      >
        Apple
      </NxButton> */}
      {/* <Button variant="outlined" startIcon={<LinkedInIcon />} fullWidth>
        Continue with LinkedIn
      </Button>
      <Button variant="outlined" startIcon={<GoogleIcon />} fullWidth>
        Continue with Google
      </Button> */}
    </Stack>
  );
}
