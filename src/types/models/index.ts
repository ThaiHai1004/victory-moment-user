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

export const AllPath = [
  "/login",
  "/",
  "/scan",
  "/corner",
  "/policies",
  "/settings/personal",
  "/settings/language",
  "/settings/policies",
  "/settings/notification",
  "/create-new-user",
  "/search-detail/all",
  "/search-detail/name",
  "/search-detail/tag",
];

export const AllPathStart = ["/corner/", "/c/", "/award/"];
