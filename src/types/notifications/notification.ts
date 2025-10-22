export type Notification = {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy?: string | null;
  status: string;
  title?: {
    en: string;
    vi: string;
  };
  subtitle?: {
    en: string;
    vi: string;
  };
  content?: {
    en: string;
    vi: string;
  };
  referenceId: string;
  referenceTo?: string | null;
  exceptionType?: string | null;
  metadata?: any | null;
  userReads: Array<{
    userId?: string | null;
    readAt?: string | null;
    __typename?: string;
  }>;
  __typename?: string;
};
