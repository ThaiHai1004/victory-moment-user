export enum LocalStorageKey {
  AuthUser = "user",
  OpenPanel = "open-panel",
}

export enum CookiesKey {
  AuthUser = "user",
  AccessToken = "access-token",
  PathName = "pathname",
}

export const cookieExpires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
