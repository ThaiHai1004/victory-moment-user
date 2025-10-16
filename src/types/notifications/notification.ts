export type Notification = {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy?: string | null;
  status: string;
  title: string;
  subtitle: string;
  content: string;
  referenceId: string;
  referenceTo?: string | null;
  metadata?: any | null;
  userReads: Array<{
    userId?: string | null;
    readAt?: string | null;
  }>;
};