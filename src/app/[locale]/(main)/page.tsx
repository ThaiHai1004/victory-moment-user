import HomeLayout from "@/features/post/components/HomeLayout";

export const metadata = {
  title: "Victory Moment",
  description: "Victory moments - Chia sẻ khoảnh khắc chiến thắng",
  openGraph: {
    title: "Victory Moment",
    description: "Victory moments - Chia sẻ khoảnh khắc chiến thắng",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    siteName: "Victory Moment",
    images: [
      {
        url: "https://firebasestorage.googleapis.com/v0/b/victory-moments-dev.firebasestorage.app/o/logo%2FLogo%20with%20text.png?alt=media&token=283d2914-c595-488b-8680-8ba854325e62",
        width: 1200,
        height: 630,
        alt: "Victory Moment Preview",
      },
    ],
    locale: "vi",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeLayout />;
}
