"use client";

import { Stack } from "@mui/material";
import { signIn, useSession } from "next-auth/react";
import NxButton from "../../../components/common/NxButton";

export default function SocialLoginButtons() {
  const { data: session } = useSession();

  return (
    <Stack direction="row" spacing={2} justifyContent="center">
      <NxButton variant="social" socialProvider="facebook" onClick={() => signIn("facebook")} size="large">
        Facebook
      </NxButton>

      <NxButton
        variant="social"
        socialProvider="linkedin"
        // fullWidth
        onClick={() => signIn("linkedin", { callbackUrl: "/create-new-user" })}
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
        onClick={() => signIn("google", { callbackUrl: "/create-new-user" })}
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
