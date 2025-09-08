export type Notification = {
  id: string;
  status: string;
  title: string;
  subtitle: string;
  image?: string | null | undefined;
  content: string;
  target: string;
  notificationType: string;
  senderId?: string | null | undefined;
  referenceId: string;
  referenceTo: string;
  sendTime: string;
  icon?: string | null | undefined;
  metadata?: any | null | undefined;
};
