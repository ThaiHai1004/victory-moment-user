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
        url: "https://firebasestorage.googleapis.com/v0/b/victory-moments-prod.firebasestorage.app/o/victory_logo.svg?alt=media&token=4c466d34-af55-4fbc-84ea-d8c799bb393c",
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
