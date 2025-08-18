import { pipe, subscribe } from 'wonka';
import { AccessToken, accessTokenSubject, deleteAccessToken, getAccessToken } from './storage';
import { AuthService, Unsubscribe } from '@/types/auth/auth';

const useJWTAuth = (): AuthService => {
  const onAuthStateChanged = (observer: (m: AccessToken | null) => void): Unsubscribe => {
    const unsubscribe = pipe(accessTokenSubject.source, subscribe(observer)).unsubscribe;

    accessTokenSubject.next(getAccessToken());

    return unsubscribe;
  };

  return {
    onAuthStateChanged,
    isAuthenticated: () => Boolean(getAccessToken()),
    signOut: (): Promise<void> => {
      deleteAccessToken();

      return Promise.resolve();
    },
    sendPasswordResetEmail: () => Promise.resolve(),
  };
};

export default useJWTAuth;
