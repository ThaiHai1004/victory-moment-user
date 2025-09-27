// types/onesignal.ts
export interface OneSignalConfig {
  appId: string;
  safari_web_id?: string;
  notifyButton?: {
    enable: boolean;
  };
  allowLocalhostAsSecureOrigin?: boolean;
}

export interface NotificationPermission {
  permission: "default" | "granted" | "denied";
}

export interface PushSubscription {
  id: string | null;
  token: string | null;
  optedIn: boolean;
  optIn(): Promise<void>;
  optOut(): Promise<void>;
}

export interface OneSignalUser {
  onesignalId: string | null;
  pushSubscription: PushSubscription;
  addEmail(email: string): Promise<void>;
  addTag(key: string, value: string): Promise<void>;
  addTags(tags: Record<string, string>): Promise<void>;
  getTags(): Promise<Record<string, string>>;
  addAlias(label: string, id: string): Promise<void>;
}

export interface OneSignalNotifications {
  permission: "default" | "granted" | "denied";
  requestPermission(): Promise<boolean>;
  addEventListener(event: string, callback: (event: any) => void): void;
}

export interface OneSignalSlidedown {
  promptPush(): Promise<void>;
}

export interface OneSignalSDK {
  init(config: OneSignalConfig): Promise<void>;
  User: OneSignalUser;
  Notifications: OneSignalNotifications;
  Slidedown: OneSignalSlidedown;
}

export interface NotificationPayload {
  playerId: string;
  message: string;
  heading?: string;
}

export interface NotificationResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export interface UserTags {
  [key: string]: string;
}

// Extend Window interface
declare global {
  interface Window {
    OneSignal?: OneSignalSDK;
    OneSignalDeferred?: Array<(OneSignal: OneSignalSDK) => void>;
  }
}
