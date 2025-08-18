import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { createDynamicRouting } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  // Typically corresponds to the `[locale]` segment
  const requested = await requestLocale;
  const locale = hasLocale(createDynamicRouting().locales, requested)
    ? requested
    : createDynamicRouting().defaultLocale;

  console.log('locale ===>', locale);

  return {
    locale,
    messages:
      locale === 'en'
        ? (await import(`../../messages/en.json`)).default
        : (await import(`../../messages/vn.json`)).default,
  };
});
