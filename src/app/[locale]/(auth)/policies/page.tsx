import PoliciesClient from "@/components/common/PoliciesClient";

export const metadata = {
  title: "Chính sách Bảo mật - Victory Moments",
  description: "Các điều khoản về quyền riêng tư và bảo mật dữ liệu của Victory Moments.",

  openGraph: {
    images: [
      {
        url: "https://firebasestorage.googleapis.com/v0/b/victory-moments-dev.firebasestorage.app/o/logo%2FLogo%20with%20text.png?alt=media&token=283d2914-c595-488b-8680-8ba854325e62",
        width: 1200,
        height: 630,
        alt: "Victory Moment Preview",
      },
    ],
  },
};

export default function PoliciesPage() {
  return <PoliciesClient />;
}
