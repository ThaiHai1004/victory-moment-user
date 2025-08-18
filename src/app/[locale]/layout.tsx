import "@/app/globals.css"; // Ensure global styles are applied
import { AuthProvider } from "@/components/common/Provider";
import { ProviderStore } from "@/components/common/ProviderStore";
import { createDynamicRouting } from "@/i18n/routing";
import { CookiesKey } from "@/types/models";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ToastContainer } from "react-toastify";
import { ProviderApollo } from "../../components/common/ProviderApollo";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(createDynamicRouting().locales, locale)) {
    notFound();
  }

  const cookieStore = await cookies();
  const rawValue = cookieStore.get(CookiesKey.AuthUser)?.value;
  let profile = null;
  if (rawValue) {
    try {
      profile = JSON.parse(rawValue);
    } catch {}
  }

  console.log("LocaleLayout profile =====>", profile);

  const preloadedState = {
    authUser: { current: profile },
  };

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>
          {/* <LanguageSwitcher></LanguageSwitcher> */}
          <ProviderStore preloadedState={preloadedState}>
            <ProviderApollo>
              <ToastContainer />
              <AuthProvider>{children}</AuthProvider>
            </ProviderApollo>
          </ProviderStore>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
