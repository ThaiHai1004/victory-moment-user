import { OneSignal, OneSignalNotificationPayload } from "onesignal-website-sdk-types";
import { MessagePayload, NotificationService } from "./types";

declare global {
  interface Window {
    OneSignal: any[] | undefined;
  }
}

const OneSignalService = (appId: string): NotificationService<OneSignal> => {
  const oneSignal: any = typeof window !== "undefined" ? (window.OneSignal = window.OneSignal || []) : [];
  let eventHandlers: [any, any][] = [];

  const isSupported = () =>
    typeof oneSignal.isPushNotificationsSupported === "function" && oneSignal.isPushNotificationsSupported();

  const init = () => {
    oneSignal.push?.(() => {
      if (!isSupported()) {
        return;
      }

      oneSignal.init({ appId });

      void oneSignal.isPushNotificationsEnabled().then((isEnabled) => {
        if (!isEnabled) {
          oneSignal.registerForPushNotifications();
        }
      });
    });
  };
  const subscribeUserId = (userId: string) =>
    void oneSignal.getUserId().then((uid: string) => {
      if (uid) {
        oneSignal.setExternalUserId(userId);
      }
    });

  const subscribe = (userId: string) => {
    return new Promise((resolve, reject) => {
      if (!isSupported()) {
        resolve(null);

        return;
      }

      oneSignal.push(() => {
        void oneSignal
          .isPushNotificationsEnabled()
          .then((enabled: boolean) => {
            if (!enabled) {
              resolve(false);

              return;
            }

            const handler = (isSubscribed: boolean) => {
              if (isSubscribed) {
                subscribeUserId(userId);

                return;
              }
            };

            const subscriptionChangeEventName = "subscriptionChange";
            oneSignal.registerForPushNotifications();
            eventHandlers.push([subscriptionChangeEventName, handler]);
            oneSignal.on(subscriptionChangeEventName, handler);

            subscribeUserId(userId);

            resolve(true);
          })
          .catch(reject);
      });
    });
  };

  const onMessage = (fn: (payload: MessagePayload) => void) => {
    if (!isSupported()) {
      return () => {
        //
      };
    }

    const eventName = "notificationDisplay";
    const handler = (payload: OneSignalNotificationPayload<Record<string, any>>) => {
      fn({
        notification: {
          title: payload.heading,
          body: payload.content,
          image: payload.icon,
        },
        data: payload.data,
        metadata: {
          link: payload.url,
        },
      });
    };

    oneSignal.push(() => {
      eventHandlers.push([eventName, handler]);
      oneSignal.on(eventName, handler);
    });

    return () => {
      oneSignal.off(eventName, handler);
      eventHandlers = eventHandlers.filter(([k]) => k !== eventName);
    };
  };

  const unsubscribe = () => {
    if (!isSupported()) {
      return Promise.resolve(true);
    }

    return new Promise<boolean>((resolve, reject) => {
      oneSignal.push(() => {
        // unsubscribe external user id and tags
        oneSignal.removeExternalUserId();
        eventHandlers.forEach(([name, handler]) => {
          oneSignal.off(name, handler);
        });
        eventHandlers = [];

        void oneSignal
          .getTags()
          .then((tags: Record<string, string> | null) => {
            const keys = tags ? Object.keys(tags) : [];

            if (!keys.length) {
              resolve(true);

              return;
            }

            return oneSignal.deleteTags(keys).then(() => {
              resolve(true);
            });
          })
          .catch(reject);
      });
    });
  };

  const sendTags = (tags: Record<string, string>): Promise<Record<string, string>> => {
    if (!isSupported()) {
      return Promise.resolve({});
    }

    return new Promise((resolve, reject) => {
      oneSignal.push(() => {
        oneSignal.sendTags(tags).then(resolve).catch(reject);
      });
    });
  };

  const getTags = (): Promise<Record<string, string>> => {
    if (!isSupported()) {
      return Promise.resolve({});
    }

    return new Promise((resolve, reject) => {
      oneSignal.push(() => {
        oneSignal.getTags().then(resolve).catch(reject);
      });
    });
  };

  const deleteTags = (keys: string[]): Promise<string[]> => {
    if (!isSupported()) {
      return Promise.resolve([]);
    }

    return new Promise((resolve, reject) => {
      oneSignal.push(() => {
        oneSignal.deleteTags(keys).then(resolve).catch(reject);
      });
    });
  };

  return {
    name: "onesignal",
    client: oneSignal,
    init,
    isSupported,
    onMessage,
    subscribe,
    unsubscribe,
    sendTags,
    getTags,
    deleteTags,
  };
};

export default OneSignalService;
