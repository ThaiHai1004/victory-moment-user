import React, { useEffect, useState } from "react";
import { useOneSignal } from "@/shared/notification/onesignal";
import OneSignal from "react-onesignal";

const NotificationManager: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const { enable, setEnable, handleSubscribe, setUserTags } = useOneSignal();

  // Function to show browser notification
  const showBrowserNotification = (title: string, body: string, icon?: string, url?: string) => {
    if (Notification.permission === "granted") {
      const notification = new Notification(title, {
        body: body,
        icon: icon || "/favicon.ico",
        badge: "/favicon.ico",
        tag: "onesignal-notification",
        requireInteraction: true,
      });

      // Handle notification click
      notification.onclick = () => {
        if (url) {
          window.open(url, "_blank");
        }
        notification.close();
      };

      setTimeout(() => {
        notification.close();
      }, 5000);
    }
  };

  const showToastNotification = (title: string, body: string) => {
    const toast = document.createElement("div");
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #333;
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      z-index: 9999;
      max-width: 350px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      animation: slideIn 0.3s ease-out;
    `;

    toast.innerHTML = `
      <div style="font-weight: bold; margin-bottom: 4px;">${title}</div>
      <div style="font-size: 14px; opacity: 0.9;">${body}</div>
      <button style="
        position: absolute;
        top: 8px;
        right: 8px;
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      ">×</button>
    `;

    if (!document.getElementById("toast-styles")) {
      const style = document.createElement("style");
      style.id = "toast-styles";
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    const closeBtn = toast.querySelector("button");
    closeBtn?.addEventListener("click", () => {
      toast.style.animation = "slideOut 0.3s ease-in";
      setTimeout(() => {
        toast.remove();
      }, 300);
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      if (document.body.contains(toast)) {
        toast.style.animation = "slideOut 0.3s ease-in";
        setTimeout(() => {
          toast.remove();
        }, 300);
      }
    }, 5000);
  };

  useEffect(() => {
    const handleNotificationClick = (event: any) => {
      console.log("OneSignal notification clicked:", event);
      // Handle notification click
      if (event.result?.url) {
        window.open(event.result.url, "_blank");
      }
    };

    const handleForegroundNotification = (event: any) => {
      console.log("OneSignal notification received in foreground:", event);

      // Get notification data
      const notification = event.notification;
      const title = notification.title || "New Notification";
      const body = notification.body || "";
      const icon = notification.icon;
      const url = notification.launchURL || notification.url;

      // Show browser notification if permission granted
      if (Notification.permission === "granted") {
        showBrowserNotification(title, body, icon, url);
      } else {
        // Fallback to custom toast notification
        showToastNotification(title, body);
      }

      // Prevent the default OneSignal notification from showing
      // Remove this line if you want both custom and OneSignal notifications
      event.preventDefault();
    };

    const handlePermissionChange = (granted: boolean) => {
      console.log("OneSignal permission changed:", granted);
      setEnable(granted);
    };

    const init = async () => {
      try {
        if (!enable) {
          setIsInitialized(true);
          await OneSignal.init({
            appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!,
            autoResubscribe: true,
            autoRegister: true,
            serviceWorkerPath: "/OneSignalSDKWorker.js",
            allowLocalhostAsSecureOrigin: true,
          });
          setIsInitialized(false);
        }

        const permission = OneSignal.Notifications.permission;
        setEnable(permission);

        if (!permission) {
          console.log("geg");
          await OneSignal.Slidedown.promptPush();
        }

        OneSignal.Notifications.addEventListener("click", handleNotificationClick);
        OneSignal.Notifications.addEventListener("foregroundWillDisplay", handleForegroundNotification);
        OneSignal.Notifications.addEventListener("permissionChange", handlePermissionChange);

        if (Notification.permission === "default") {
          try {
            const permission = await Notification.requestPermission();
            console.log("Browser notification permission:", permission);
          } catch (error) {
            console.log("Error requesting notification permission:", error);
          }
        }

        handleSubscribe("ff9c8a86-4044-4394-a8c7-4ec1d144af58");
        setUserTags();
      } catch (error) {
        console.log("error :>> ", error);
      }
    };

    init();

    return () => {
      try {
        OneSignal.Notifications.removeEventListener("click", handleNotificationClick);
        OneSignal.Notifications.removeEventListener("foregroundWillDisplay", handleForegroundNotification);
        OneSignal.Notifications.removeEventListener("permissionChange", handlePermissionChange);
      } catch (error) {
        console.log("Error removing event listeners:", error);
      }
    };
  }, [enable]);

  return <></>;
};

export default NotificationManager;
