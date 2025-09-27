import React, { useEffect, useState } from "react";
import { useOneSignal } from "@/shared/notification/onesignal";
import OneSignal from "react-onesignal";
import { toast } from "react-toastify";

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
            // notifyButton: { enable: true },
            autoResubscribe: true,
            autoRegister: true,
            serviceWorkerPath: "/OneSignalSDKWorker.js",
            allowLocalhostAsSecureOrigin: true,
          });
          setIsInitialized(false);
        }

        const permission = OneSignal.Notifications.permission;
        setEnable(permission);

        setEnable(OneSignal.Notifications.permission);

        if (!permission) {
          console.log("geg");
          // try {
          //   const tte = await OneSignal.Notifications.requestPermission();
          //   console.log("Quyền:", tte);
          // } catch (err) {
          //   // Không in ra console
          // }
          await OneSignal.Slidedown.promptPush();
        }

        // await OneSignal.login("hai_01");
        // await OneSignal.User.addAlias("myAlias", "hai");
        handleSubscribe("ff9c8a86-4044-4394-a8c7-4ec1d144af58");
        setUserTags();

        // await OneSignal.Debug.setLogLevel("none");
      } catch (error) {
        console.log("error :>> ", error);
      }
    };
    init();
  }, [enable]);

  useEffect(() => {
    OneSignal.Notifications.addEventListener("foregroundWillDisplay", (event) => {
      // event.preventDefault();

      const data = event?.notification?.additionalData || {};
      console.log("data", data);
      // const type = data?.type;
      const type = "";

      toast(
        <div className="custom-notification">
          {/* <img src={event?.notification?.icon} alt="icon" width={32} height={32} /> */}
          <div className="text">"TESDF"</div>
        </div>,
        {
          autoClose: 5000,
          onClick: () => {
            console.log("Clicked notification:", event);
            // TODO: navigate hoặc xử lý click
          },
        },
      );
    });
  }, []);

  return <></>;
};

export default NotificationManager;
