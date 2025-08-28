"use client";

import { Stack } from "@mui/material";
import { signIn } from "next-auth/react";
import NxButton from "../../../components/common/NxButton";

export default function SocialLoginButtons() {
  // const { data: session } = useSession();

  return (
    <Stack spacing={1}>
      <NxButton
        variant="social"
        socialProvider="facebook"
        fullWidth
        onClick={() =>
          signIn("facebook", {
            callbackUrl: "/",
          })
        }
        size="large"
      >
        Continue with Facebook
      </NxButton>

      <NxButton
        variant="social"
        socialProvider="linkedin"
        fullWidth
        onClick={() =>
          signIn("linkedin", {
            callbackUrl: "/",
          })
        }
        size="large"
        sx={{ py: 1.5 }}
      >
        Continue with LinkedIn
      </NxButton>

      <NxButton
        variant="social"
        socialProvider="google"
        fullWidth
        // onClick={() =>
        //   signIn("google", {
        //     callbackUrl: "/",
        //   })
        // }
        onClick={() => signIn("google")}
        size="large"
        sx={{ py: 1.5 }}
      >
        Continue with Google
      </NxButton>
      {/* <Button variant="outlined" startIcon={<LinkedInIcon />} fullWidth>
        Continue with LinkedIn
      </Button>
      <Button variant="outlined" startIcon={<GoogleIcon />} fullWidth>
        Continue with Google
      </Button> */}
    </Stack>
  );
}
