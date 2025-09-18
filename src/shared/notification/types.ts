export declare type NotificationPayload = {
  title?: string;
  body?: string;
  image?: string;
};

export declare type NotificationMetadata = {
  link?: string;
};

export declare type MessagePayload = {
  notification?: NotificationPayload;
  data?: {
    notification_id?: string;
    subject_type?: string;
    subject_id?: string;
  } & Record<string, string>;
  metadata?: NotificationMetadata;
  from?: string;
};

export type Unsubscribe = () => void;
export type NotificationService<T> = {
  name: string;
  client: T;
  init: () => void;
  isSupported: () => boolean;
  subscribe: (userId: string) => Promise<unknown>;
  unsubscribe: () => Promise<boolean>;
  onMessage: (fn: (payload: MessagePayload) => void) => Unsubscribe;
  sendTags: (tags: Record<string, string>) => Promise<Record<string, string>>;
  getTags: () => Promise<Record<string, string>>;
  deleteTags: (keys: string[]) => Promise<string[]>;
};
