import HomeLayout from "@/features/post/components/HomeLayout";

export const metadata = {
  title: "Victory Moment",
  description: "jajaajfbas áhfahsdkf làdahlsdhfkj áhjdfhkjasdf ạdfhlasdhfjasdhflj",
  openGraph: {
    title: "Victory Moment",
    description: "jajaajfbas áhfahsdkf làdahlsdhfkj áhjdfhkjasdf ạdfhlasdhfjasdhflj",
    url: "https://victory-moments-dev.web.app/", // URL của trang chủ hoặc bài viết
    siteName: "Victory Moment",
    images: [
      {
        url: "https://cdn-media.sforum.vn/storage/app/media/1image/fIfa-club-world-cup-2025-thumbnail.jpg", // ảnh preview
        width: 1200,
        height: 630,
        alt: "Victory Moment Preview",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
};

export default async function HomePage() {
  return <HomeLayout />;
}
