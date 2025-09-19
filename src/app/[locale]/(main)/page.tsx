import HomeLayout from "@/features/post/components/HomeLayout";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const url = `https://victory-moment-user.vercel.app`;

  return {
    title: `Victory Moment dfdf`,
    description: "Test",
    openGraph: {
      title: "Title ne",
      description: "post.description",
      url,
      siteName: "Victory Moment",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: "post.title",
      description: "post.description",
    },
  };
}

export default function HomePage() {
  return <HomeLayout />;
}
