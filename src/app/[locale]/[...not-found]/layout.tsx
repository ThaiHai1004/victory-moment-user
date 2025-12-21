import { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 | Victory Moment",
  description: "The page you are looking for does not exist or has been removed.",
  robots: "noindex, nofollow",
};

export default function NotFoundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
