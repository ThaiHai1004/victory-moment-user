import { deleteProfileCookie } from "@/app/actions";
import { RootState } from "@/store/store";
import { LOGIN_PATH } from "@/utils/constant";
import { BProgress } from "@bprogress/core";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";

export function useGuestDialog() {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [isGuestDialogOpen, setGuestDialogOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const requireLogin = async (action: () => void) => {
    const res = await fetch("/api/token/check");
    const data = await res.json();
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
      if (!sessionStorage.getItem("callbackUrl")) {
        sessionStorage.setItem("callbackUrl", window.location.pathname);
      }
      const callbackUrl = pathname + (searchParams.toString() ? `?${searchParams}` : "");

      router.push(`${LOGIN_PATH}?callbackUrl=${encodeURIComponent(callbackUrl)}`);
    },
  };

  return { requireLogin, GuestDialogProps, profile };
}
