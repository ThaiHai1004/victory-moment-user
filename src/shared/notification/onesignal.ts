import { useState } from "react";
import OneSignal from "react-onesignal";
export type UserTags = Record<string, string | number | boolean>;

interface UseOneSignalReturn {
  handleSubscribe: (externalId: string) => void;
  handleUnsubscribe: () => void;
  setUserTags: (userId: string) => void;
  enable: boolean;
  setEnable: (val: boolean) => void;
}

export const useOneSignal = (): UseOneSignalReturn => {
  const [enable, setEnable] = useState(false);

  const handleSubscribe = async (externalId: string) => {
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        console.warn("Người dùng chưa cho phép notification");
        return false;
      }

      await OneSignal.login(externalId);

      console.log("User subscribed thành công với externalId:", externalId);
      return true;
    } catch (err) {
      console.error("Subscription error:", err);
      return false;
    }
  };

  const handleUnsubscribe = async () => {
    try {
      await OneSignal.logout();
      console.log("User unsubscribed thành công");
      return true;
    } catch (err) {
      console.error("Unsubscribe error:", err);
      return false;
    }
  };

  const setUserTags = async (userId: string) => {
    try {
      console.log("enable", enable);
      await OneSignal.User.addTags({ user_id: userId });
      // alert("Tags đã được set!");
    } catch (error) {
      console.error("Lỗi khi set tags:", error);
    }
  };

  return {
    handleSubscribe,
    handleUnsubscribe,
    setUserTags,
    enable,
    setEnable,
  };
};
