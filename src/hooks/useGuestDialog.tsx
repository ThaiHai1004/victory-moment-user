import { deleteProfileCookie } from "@/app/actions";
import { RootState } from "@/store/store";
import { LOGIN_PATH } from "@/utils/constant";
import { BProgress } from "@bprogress/core";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";

export function useGuestDialog() {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [isGuestDialogOpen, setGuestDialogOpen] = useState(false);
  const router = useRouter();

  const requireLogin = async (action: () => void) => {
    const res = await fetch("/api/token/check");
    const data = await res.json();
    console.log("token =====>", data);
    if (!profile || !data?.token?.access_token) {
      setGuestDialogOpen(true);
      await deleteProfileCookie();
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
