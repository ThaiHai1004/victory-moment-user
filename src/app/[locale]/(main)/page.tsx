import Profile from "@/features/post/post";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export const metadata = {
  title: "Victory Moment",
};

export default function HomePage() {
  const t = useTranslations("HomePage");
  return (
    <div>
      <h1>{t("title")}</h1>
      <Link href="/about">{t("about")}</Link>
      <Profile />
    </div>
  );
}
