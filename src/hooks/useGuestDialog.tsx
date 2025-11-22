import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { LOGIN_PATH } from "@/utils/constant";
import { BProgress } from "@bprogress/core";
import { getAccessToken } from "@/graphql/jwt/storage";

export function useGuestDialog() {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [isGuestDialogOpen, setGuestDialogOpen] = useState(false);
  const router = useRouter();
  const tokenData = getAccessToken();

  const requireLogin = (action: () => void) => {
    if (!profile || !tokenData || !tokenData?.access_token) {
      setGuestDialogOpen(true);
    } else {
      action();
    }
  };

  const GuestDialogProps = {
    open: isGuestDialogOpen,
    onClose: () => setGuestDialogOpen(false),
    onConfirm: () => {
      setGuestDialogOpen(false);
      BProgress.start();
      router.push(LOGIN_PATH);
    },
  };

  return { requireLogin, GuestDialogProps, profile };
}
