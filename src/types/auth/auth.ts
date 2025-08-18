export type IVerifyOtpResponse = {
  id: string;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  isNewUser: boolean;
};

export type IRefreshTokenResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

export type Unsubscribe = () => void;

export type AuthService<U = unknown> = {
  isAuthenticated: () => boolean | null;
  onAuthStateChanged: (
    nextOrObserver: (a: U | null) => void,
    error?: ((a: Error) => void) | undefined,
    completed?: () => void,
  ) => Unsubscribe;
  signOut: () => Promise<void>;
  sendPasswordResetEmail: (email: string) => Promise<void>;
};

export const ACTIVE_STATUS = 'active';
export const IN_ACTIVE_STATUS = 'inActive';

export const ENV_LOCAL = 'local';
export const ENV_PROD = 'production';

export enum StatusApiCode {
  Unauthorized = 401,
  Forbidden = 403,
}
