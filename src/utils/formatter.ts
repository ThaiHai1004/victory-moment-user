import moment from "moment";
import { useTranslations } from "next-intl";

export function textSliceLimit(item: string, limit: number, isNotDot?: boolean) {
  if (item && item.length > limit) {
    if (isNotDot) {
      return item.slice(0, limit);
    }

    return item.slice(0, limit) + "...";
  }

  return item;
}

export function FormatDateFullTime(
  time: Date | string,
  { locale, format } = {
    locale: true,
    format: "HH:mm, DD/MM/YYYY",
  },
) {
  if (!time) {
    return "";
  }

  return moment(time).utc(locale).format(format);
}

export function FormatDateTime(time: Date | string, formatOutput: string = "DD/MM/YYYY", locale: string = "en") {
  if (!time) {
    return "";
  }

  return moment(time).locale(locale).format(formatOutput);
}

export function getYearCurrent() {
  return moment().format("YYYY");
}

export function timeAgo(dateString: string): string {
  const t = useTranslations("common");
  const now = new Date();
  const updatedAt = new Date(dateString);
  const diff = Math.floor((now.getTime() - updatedAt.getTime()) / 1000); // tính bằng giây

  if (diff < 60) {
    return t("default_ago");
  }

  const minutes = Math.floor(diff / 60);
  if (minutes < 60) {
    return `${minutes} ${t("minutes_ago")}`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} ${t("hours_ago")}`;
  }

  const days = Math.floor(hours / 24);
  if (days < 30) {
    return `${days} ${t("days_ago")}`;
  }

  const months = Math.floor(days / 30);
  if (months < 12) {
    return `${months} ${t("months_ago")}`;
  }

  const years = Math.floor(months / 12);
  return `${years} ${t("years_ago")}`;
}

export function capitalizeWords(str: string): string {
  return str.toLocaleLowerCase("vi").replace(/(^|\s|[-–—/\\(){}\[\].,;:!?])(\p{L})/gu, (_match, sep, ch) => {
    return sep + ch.toLocaleUpperCase("vi");
  });
}
