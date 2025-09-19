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

// Fixed metadata generation
// export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
//   const { locale } = await params;

//   const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://victorymoments.com";

//   // Hardcoded metadata cho đến khi setup translation files
//   const metadata = {
//     en: {
//       siteName: "Victory Moments",
//       defaultTitle: "Victory Moments - Celebrate Your Achievements",
//       siteDescription: "Share and celebrate your victory moments with friends. Connect, inspire, and achieve together.",
//     },
//     vi: {
//       siteName: "Victory Moments",
//       defaultTitle: "Victory Moments - Chia sẻ khoảnh khắc chiến thắng",
//       siteDescription:
//         "Chia sẻ và tôn vinh những khoảnh khắc chiến thắng cùng bạn bè. Kết nối, truyền cảm hứng và cùng nhau thành công.",
//     },
//   };

//   const currentMeta = metadata[locale as keyof typeof metadata] || metadata.en;

//   // Tạo alternate languages
//   const alternateLanguages: Record<string, string> = {
//     en: `${baseUrl}/en`,
//     vi: `${baseUrl}/vi`,
//   };

//   return {
//     title: {
//       template: "Victory Moments",
//       default: currentMeta.defaultTitle,
//     },
//     description: currentMeta.siteDescription,
//     metadataBase: new URL(baseUrl),

//     // Multi-language support
//     alternates: {
//       canonical: `${baseUrl}/${locale}`,
//       languages: alternateLanguages,
//     },

//     // Open Graph
//     openGraph: {
//       type: "website",
//       locale: locale === "vi" ? "vi_VN" : "en_US",
//       siteName: currentMeta.siteName,
//       title: currentMeta.defaultTitle,
//       description: currentMeta.siteDescription,
//       images: [
//         {
//           url: "/og-victory-moments.jpg",
//           width: 1200,
//           height: 630,
//           alt: currentMeta.siteName,
//         },
//       ],
//       url: `${baseUrl}/${locale}`,
//     },

//     // Twitter
//     twitter: {
//       card: "summary_large_image",
//       title: currentMeta.defaultTitle,
//       description: currentMeta.siteDescription,
//       images: ["/og-victory-moments.jpg"],
//       creator: "@victorymoments",
//     },

//     // Robots
//     robots: {
//       index: true,
//       follow: true,
//       googleBot: {
//         index: true,
//         follow: true,
//         "max-video-preview": -1,
//         "max-image-preview": "large",
//         "max-snippet": -1,
//       },
//     },

//     // Keywords for social media platform
//     keywords:
//       locale === "vi"
//         ? ["mạng xã hội", "chia sẻ", "khoảnh khắc", "thành công", "chiến thắng", "cộng đồng", "truyền cảm hứng"]
//         : ["social media", "share", "moments", "success", "victory", "community", "inspiration", "achievements"],

//     // App-specific metadata
//     applicationName: "Victory Moments",
//     authors: [{ name: "Victory Moments Team" }],
//     generator: "Next.js",

//     // Verification tags
//     verification: {
//       google: process.env.GOOGLE_VERIFICATION,
//       other: {
//         "facebook-domain-verification": process.env.FACEBOOK_VERIFICATION || "",
//       },
//     },

//     // Additional tags
//     other: {
//       "apple-mobile-web-app-capable": "yes",
//       "apple-mobile-web-app-status-bar-style": "black-translucent",
//       "apple-mobile-web-app-title": "Victory Moments",
//       "theme-color": "#2563eb", // Victory blue theme
//     },
//   };
// }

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

        {/* Facebook Open Graph */}
        <meta property="og:title" content="Victory Moment - Your Success Stories" />
        <meta
          property="og:description"
          content="Share and celebrate your victory moments with the world. Connect, inspire, and grow together."
        />
        <meta property="og:image" content="https://victory-moment-user.vercel.app/og-image.jpg" />
        <meta property="og:url" content="https://victory-moment-user.vercel.app" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Victory Moment" />
        <meta property="og:locale" content="en_US" />

        {/* Facebook App ID */}
        <meta property="fb:app_id" content="574341375609784" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Victory Moment - Your Success Stories" />
        <meta
          name="twitter:description"
          content="Share and celebrate your victory moments with the world. Connect, inspire, and grow together."
        />
        <meta name="twitter:image" content="https://victory-moment-user.vercel.app/og-image.jpg" />

        {/* Additional Meta Tags */}
        <meta
          name="description"
          content="Share and celebrate your victory moments with the world. Connect, inspire, and grow together."
        />
        <meta name="keywords" content="victory, success, achievement, milestone, celebration" />
        <meta name="author" content="Victory Moment Team" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://victory-moment-user.vercel.app" />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.fbAsyncInit = function() {
                FB.init({
                  appId: '574341375609784',
                  cookie: true,
                  xfbml: true,
                  version: 'v18.0'
                });
              };
            `,
          }}
        />
        <script async defer crossOrigin="anonymous" src="https://connect.facebook.net/en_US/sdk.js" />

        {/* Victory Moments specific meta tags */}
        {/* <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" /> */}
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
