import { defineRouting } from 'next-intl/routing';

// Static router ===============================================================================

// export const routing = defineRouting({
//   // A list of all locales that are supported
//   locales: ['vi', 'en'],
//   localePrefix: 'as-needed',
//   // Used when no locale matches
//   defaultLocale: 'vi',
//   localeDetection: false,
// });

// ==============================================================================================

// Dynamic router ===============================================================================

export function createDynamicRouting(userLocale?: any) {
  return defineRouting({
    locales: ['vi', 'en'],
    localePrefix: 'as-needed',
    defaultLocale: userLocale,
    localeDetection: false,
  });
}
