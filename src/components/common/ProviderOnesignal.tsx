"use client";

import React, { useEffect, useState } from "react";
import { useOneSignal } from "@/shared/notification/onesignal";
import OneSignal from "react-onesignal";

const NotificationManager: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const { enable, setEnable, handleSubscribe, setUserTags } = useOneSignal();

  useEffect(() => {
    const init = async () => {
      try {
        if (!enable) {
          setIsInitialized(true);
          await OneSignal.init({
            appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!,
            autoResubscribe: true,
            autoRegister: true,
            serviceWorkerPath: "/OneSignalSDKWorker.js",
            // allowLocalhostAsSecureOrigin: true,
          });
          setIsInitialized(false);
        }

        const permission = OneSignal.Notifications.permission;
        setEnable(permission);

        if (!permission) {
          await OneSignal.Slidedown.promptPush();
        }

        // login, set alias, tag user
        handleSubscribe("ff9c8a86-4044-4394-a8c7-4ec1d144af58");
        setUserTags();

        OneSignal.Notifications.addEventListener("foregroundWillDisplay", (event) => {
          const title = event.notification?.title || "No title";
          const body = event.notification?.body || "No message";

          alert(`📢 ${title}\n\n${body}`);
        });
      } catch (error) {
        console.log("error :>> ", error);
      }
    };

    init();
  }, [enable]);

  return null;
};

export default NotificationManager;
