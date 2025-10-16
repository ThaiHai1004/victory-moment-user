// components/NotificationManager.tsx
import React, { useEffect, useState } from "react";
import { useOneSignal } from "@/shared/notification/onesignal";
import { NotificationPayload, NotificationResponse } from "@/shared/notification/types";
import OneSignal from "react-onesignal";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { fetchAndUpdateNotifications } from "@/features/notifications/notificationActions";
import { setShouldReloadNotifications } from "@/features/notifications/notificationSlice";

interface NotificationData {
  id: string;
  title: string;
  body: string;
  icon?: string;
  url?: string;
  timestamp: number;
}

const NotificationManager: React.FC = () => {
  const dispatch = useDispatch();
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const { enable, setEnable, handleSubscribe, setUserTags } = useOneSignal();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const showBrowserNotification = (title: string, body: string, icon?: string, url?: string) => {
    if (Notification.permission === "granted") {
      const notification = new Notification(title, {
        body: body,
        icon: icon || "/favicon.ico",
        badge: "/favicon.ico",
        tag: "onesignal-notification",
        requireInteraction: true,
      });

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

  const addNotification = (title: string, body: string, icon?: string, url?: string) => {
    const newNotification: NotificationData = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title,
      body,
      icon,
      url,
      timestamp: Date.now(),
    };

    setNotifications((prev) => [newNotification, ...prev]);

    setTimeout(() => {
      removeNotification(newNotification.id);
    }, 10000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const handleNotificationClick = (notification: NotificationData) => {
    if (notification.url) {
      window.open(notification.url, "_blank");
    }
    removeNotification(notification.id);
  };

  const showToastNotification = (title: string, body: string) => {
    const toast = document.createElement("div");
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #FFFFFF;
      color: #333;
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

  const getNotificationUrl = (notification: any) => {
    if (notification?.additionalData?.referenceId) {
      return `${process.env.NEXT_PUBLIC_BASE_URL}/corner/${notification.additionalData.referenceId}`;
    }
    return notification.launchURL || notification.url || null;
  };

  useEffect(() => {
    if (!document.getElementById("notification-styles")) {
      const style = document.createElement("style");
      style.id = "notification-styles";
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        @keyframes bounceIn {
          0% {
            transform: translateX(100%) scale(0.3);
            opacity: 0;
          }
          50% {
            transform: translateX(-10px) scale(1.05);
          }
          70% {
            transform: translateX(0) scale(0.95);
          }
          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }

    const handleNotificationClickEvent = (event: any) => {
      console.log("OneSignal notification clicked:", event);
      const url = getNotificationUrl(event.notification || event.result);
      if (url) {
        window.open(url, "_blank");
      }
    };

    const handleForegroundNotification = async (event: any) => {
      console.log("OneSignal notification received in foreground:", event);

      // Get notification data
      const notification = event.notification;
      const title = notification.title || "New Notification";
      const body = notification.body || "";
      const icon = notification.icon;
      const url =
        (notification?.additionalData?.referenceId &&
          `${process.env.NEXT_PUBLIC_BASE_URL}/corner/${notification?.additionalData?.referenceId}`) ||
        notification.launchURL ||
        notification.url;

      // Add notification to UI state immediately
      addNotification(title, body, icon, url);

      dispatch(setShouldReloadNotifications(true));

      // Show browser notification if permission granted
      if (Notification.permission === "granted") {
        showBrowserNotification(title, body, icon, url);
      } else {
        // Fallback to custom toast notification
        showToastNotification(title, body);
      }

      // Prevent the default OneSignal notification from showing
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
            // autoResubscribe: true,
            autoRegister: true,
            serviceWorkerPath: "/OneSignalSDKWorker.js",
            allowLocalhostAsSecureOrigin: true,
          });
          setIsInitialized(false);
        }

        const permission = OneSignal.Notifications.permission;
        setEnable(permission);

        if (!permission) {
          console.log("Requesting notification permission...");
          await OneSignal.Slidedown.promptPush();
        }

        OneSignal.Notifications.addEventListener("click", handleNotificationClickEvent);
        OneSignal.Notifications.addEventListener("foregroundWillDisplay", handleForegroundNotification);
        OneSignal.Notifications.addEventListener("permissionChange", handlePermissionChange);

        console.log("Notification.permission", Notification.permission);

        if (Notification.permission === "default") {
          try {
            const permission = await Notification.requestPermission();
            console.log("Browser notification permission:", permission);
          } catch (error) {
            console.log("Error requesting notification permission:", error);
          }
        }

        if (profile && profile.id) {
          handleSubscribe(profile.id);
          setUserTags(profile.id);
        }
      } catch (error) {
        console.log("OneSignal initialization error:", error);
      }
    };

    init();

    return () => {
      try {
        OneSignal.Notifications.removeEventListener("click", handleNotificationClickEvent);
        OneSignal.Notifications.removeEventListener("foregroundWillDisplay", handleForegroundNotification);
        OneSignal.Notifications.removeEventListener("permissionChange", handlePermissionChange);
      } catch (error) {
        console.log("Error removing event listeners:", error);
      }
    };
  }, [enable]);

  return (
    <>
      {/* Notification Container */}
      {notifications.length > 0 && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: 10000,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxWidth: "400px",
            pointerEvents: "none",
          }}
        >
          {notifications.map((notification, index) => (
            <div
              key={notification.id}
              style={{
                backgroundColor: "white",
                // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "black",
                padding: "16px 20px",
                borderRadius: "12px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                cursor: notification.url ? "pointer" : "default",
                transform: "translateX(0)",
                animation: `bounceIn 0.6s ease-out ${index * 0.1}s both`,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                position: "relative",
                overflow: "hidden",
                pointerEvents: "auto",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onClick={() => handleNotificationClick(notification)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02) translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1) translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
              }}
            >
              {/* Animated background effect */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "-100%",
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                  animation: "shimmer 3s infinite",
                }}
              />

              {/* Notification Icon */}
              <div
                style={{
                  position: "absolute",
                  top: "12px",
                  left: "12px",
                  width: "8px",
                  height: "8px",
                  background: "#4CAF50",
                  borderRadius: "50%",
                  animation: "pulse 2s infinite",
                }}
              />

              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", position: "relative", zIndex: 1 }}>
                {notification.icon && (
                  <div
                    style={{
                      flexShrink: 0,
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: "2px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <img
                      src={notification.icon}
                      alt=""
                      style={{
                        width: "40px",
                        height: "40px",
                        display: "block",
                      }}
                    />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0, paddingLeft: notification.icon ? "0" : "16px" }}>
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "16px",
                      marginBottom: "4px",
                      wordBreak: "break-word",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    🔔 {notification.title}
                  </div>

                  <div
                    style={{
                      fontSize: "14px",
                      opacity: 0.9,
                      lineHeight: "1.4",
                      wordBreak: "break-word",
                    }}
                  >
                    {notification.body}
                  </div>

                  {notification.url && (
                    <div
                      style={{
                        fontSize: "12px",
                        marginTop: "8px",
                        opacity: 0.7,
                        fontStyle: "italic",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      🔗 Click to open link
                    </div>
                  )}

                  <div
                    style={{
                      fontSize: "11px",
                      marginTop: "6px",
                      opacity: 0.6,
                    }}
                  >
                    {new Date(notification.timestamp).toLocaleTimeString()}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeNotification(notification.id);
                  }}
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    border: "none",
                    color: "white",
                    fontSize: "18px",
                    cursor: "pointer",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255,0,0,0.6)";
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  ×
                </button>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  height: "3px",
                  background: "black",
                  // background: "rgba(255,255,255,0.3)",
                  width: "100%",
                  borderRadius: "0 0 12px 12px",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: "rgba(255,255,255,0.7)",
                    borderRadius: "0 0 12px 12px",
                    animation: "shrink 10s linear",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add shrink animation for progress bar */}
      <style jsx>{`
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </>
  );
};

export default NotificationManager;
