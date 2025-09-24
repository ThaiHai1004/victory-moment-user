import HomeLayout from "@/features/post/components/HomeLayout";

export const metadata = {
  title: "Victory Moment",
  description: "Victory moments - Chia sẻ khoảnh khắc chiến thắng",
  openGraph: {
    title: "Victory Moment",
    description: "Victory moments - Chia sẻ khoảnh khắc chiến thắng",
    url: "https://victory-moments-dev.web.app/",
    siteName: "Victory Moment",
    // images: [
    //   {
    //     url: "https://cdn-media.sforum.vn/storage/app/media/1image/fIfa-club-world-cup-2025-thumbnail.jpg",
    //     width: 1200,
    //     height: 630,
    //     alt: "Victory Moment Preview",
    //   },
    // ],
    locale: "vi",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeLayout />;
}
