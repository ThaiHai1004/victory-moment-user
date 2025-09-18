import "@/app/globals.css";
import { ProgressWrapper } from "@/components/common/ProgressWrapper";
import { AuthProvider } from "@/components/common/Provider";
import { ProviderStore } from "@/components/common/ProviderStore";
import { createDynamicRouting } from "@/i18n/routing";
import { CookiesKey } from "@/types/models";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Viewport } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ToastContainer } from "react-toastify";
import { ProviderApollo } from "../../components/common/ProviderApollo";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale
  if (!hasLocale(createDynamicRouting().locales, locale)) {
    notFound();
  }

  // Get user profile from cookies
  const cookieStore = await cookies();
  const rawValue = cookieStore.get(CookiesKey.AuthUser)?.value;
  let profile = null;
  if (rawValue) {
    try {
      profile = JSON.parse(rawValue);
    } catch {
      // Handle parse error silently
    }
  }

  const preloadedState = {
    authUser: { current: profile },
    award: { claimedAward: null },
  };

  return (
    <html lang={locale} dir="ltr">
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css?family=Inter" rel="stylesheet"></link>

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased bg-gray-50 dark:bg-gray-900">
        <AppRouterCacheProvider>
          <NextIntlClientProvider locale={locale}>
            <ProviderStore preloadedState={preloadedState}>
              <ProviderApollo>
                <ToastContainer />
                <AuthProvider>
                  <ProgressWrapper>{children}</ProgressWrapper>
                </AuthProvider>
              </ProviderApollo>
            </ProviderStore>
          </NextIntlClientProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
