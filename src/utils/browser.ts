const alphaDigits = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const getCurrentHost = (): string => window.location.host;

export function getSystemLanguages(): readonly string[] {
  return window.navigator.languages;
}

export const getUserAgent = (): string => window.navigator.userAgent;

export const queryCameraPermission = () => window.navigator.permissions.query({ name: "camera" as PermissionName });

export const queryMicrophonePermission = () =>
  window.navigator.permissions.query({ name: "microphone" as PermissionName });

export const getQueryParamValue = (value: string | string[]): string | undefined => {
  return Array.isArray(value) ? value[0] : value;
};

export const generateRandomString = (len = 16, wishlist = alphaDigits): string =>
  Array(len)
    .fill("")
    .map(
      () => wishlist[Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / (0xffffffff + 1)) * wishlist.length)],
    )
    .join("");

export const generateUniqueId = (len = 6) => {
  const now = new Date();
  const sDate =
    now.getUTCFullYear().toString(32) +
    alphaDigits[now.getUTCMonth()] +
    alphaDigits[now.getUTCDate()] +
    alphaDigits[now.getUTCHours()] +
    alphaDigits[now.getUTCMinutes()] +
    alphaDigits[now.getUTCSeconds()];

  return `${sDate}${generateRandomString(len)}`;
};

export const encodeBase64 = (str: string): string => window.btoa(encodeURIComponent(str));

export const decodeBase64 = (str: string): string => decodeURIComponent(window.atob(str));

export const decodeBase64Unsafe = (str: string, defaultValue = ""): string => {
  try {
    return decodeBase64(str);
  } catch {
    return defaultValue;
  }
};

export const getCurrentBaseUri = () => {
  if (typeof window === "object") {
    return `${window.location.protocol}//${window.location.host}`;
  }

  return "";
};

// export const getNavigatorPlatform = (): string => navigator.platform || '';

// export const getBrowserPlatform = () => {
//   const ua = navigator.userAgent;
//   let tem,
//     M = ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) ?? [];

//   if (/trident/i.test(M[1])) {
//     tem = /\brv[ :]+(\d+)/g.exec(ua) ?? [];

//     return 'IE ' + (tem[1] || '');
//   }

//   if (M[1] === 'Chrome') {
//     tem = ua.match(/\b(OPR|Edge)\/(\d+)/);

//     if (tem !== null) {
//       return tem.slice(1).join(' ').replace('OPR', 'Opera');
//     }
//   }
//   M = M[2] ? [M[1], M[2]] : [navigator.appName, navigator.appVersion, '-?'];

//   if ((tem = ua.match(/version\/(\d+)/i)) !== null) {
//     M.splice(1, 1, tem[1]);
//   }

//   return M.join(' ');
// };

export const isIOS = () => {
  const ua = navigator.userAgent;

  // iPhone / iPod
  if (/iPhone|iPod/i.test(ua)) return true;

  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return true;

  return false;
};
