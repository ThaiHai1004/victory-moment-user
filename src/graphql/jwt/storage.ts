import { Maybe } from "@/utils/data";
import { makeSubject } from "wonka";

export type AccessToken = {
  access_token: string;
  expiry: number;
  expires_in?: Maybe<number>;
  refresh_token?: Maybe<string>;
  isNewUser?: Maybe<boolean>;
  authMethod?: Maybe<string>;
};

export const AppAccessToken = `${process.env.REACT_APP_APP_NAME || "app"}-access-token`;

const isServer = () => typeof window === "object";

export const getAccessToken = (): AccessToken | null => {
  if (!isServer()) {
    return null;
  }

  const rawToken = localStorage.getItem(AppAccessToken);

  if (!rawToken) {
    return null;
  }

  try {
    return JSON.parse(rawToken) as AccessToken;
  } catch {
    return null;
  }
};

export const accessTokenSubject = makeSubject<AccessToken | null>();

export const setAccessToken = (token: Omit<AccessToken, "expiry">): void => {
  console.log("Setting access token...", token);
  if (!isServer()) {
    return;
  }

  const newToken: AccessToken = {
    ...token,
    expiry: new Date().getTime() + (token?.expires_in ?? 60) * 1000,
  };

  localStorage.setItem(AppAccessToken, JSON.stringify(newToken));
  accessTokenSubject.next(newToken);
};

export const deleteAccessToken = (): void => {
  localStorage.removeItem(AppAccessToken);
  accessTokenSubject.next(null);
};
