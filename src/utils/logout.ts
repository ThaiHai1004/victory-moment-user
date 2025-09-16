import { deleteProfileCookie } from "@/app/actions";
import authSlice from "@/features/auth/authSlice";
import { BProgress } from "@bprogress/core";
import { signOut } from "next-auth/react";




export async function handleLogout({
    dispatch,
    router,
    profile,
    handleProfileMenuClose
}:{
    dispatch: any,
    router: any,
    profile: any,
    handleProfileMenuClose?: () => void
}){
    const handleLocalLogout = async () => {
      BProgress.start();
    dispatch(authSlice.actions.logout());
    await deleteProfileCookie();

    router.push("/login");
  };

  const handleSocialLogout = async () => {
    BProgress.start();
    dispatch(authSlice.actions.logout());
    await deleteProfileCookie();
    await signOut({
      redirect: true,
      callbackUrl: "/login",
    });
  };

  if (profile?.linkedInId || profile?.facebookId || profile?.googleId) {
    await handleSocialLogout();
  } else {
    await handleLocalLogout();
  }
  if (handleProfileMenuClose) handleProfileMenuClose();
}