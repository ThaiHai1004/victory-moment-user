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

export function timeAgo(dateString: string,  t: (key: string) => string): string {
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

export function validateEmail(value: string | undefined): boolean {
  if (!value) return false;

  if (value.trim().length === 0) return false;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const trimmedValue = value.trim();

  if (trimmedValue.startsWith(".") || trimmedValue.endsWith(".")) return false;
  if (trimmedValue.includes("..")) return false;
  if (trimmedValue.split("@").length !== 2) return false;

  const [localPart, domainPart] = trimmedValue.split("@");

  if (!localPart || localPart.length === 0) return false;
  if (localPart.startsWith(".") || localPart.endsWith(".")) return false;

  if (!domainPart || domainPart.length === 0) return false;
  if (!domainPart.includes(".")) return false;
  if (domainPart.startsWith(".") || domainPart.endsWith(".")) return false;

  return emailRegex.test(trimmedValue);
}

export function validateNotOnlySpaces(value: string | undefined, required = false): boolean {
  if (!required && !value) return true;
  return value ? value.trim().length > 0 : false;
}

export function convertHtmlToPlainText(html: string) {
  if (!html) return "";

  let text = html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n");

  text = text.replace(/<[^>]*>/g, "");

  text = text.replace(/\n{2,}/g, "\n");

  return text.trim();
}

export const removeVietnameseDiacritics = (str: string) => {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
};

export function getGreetingByTime(displayName?: string): string {
    const t = useTranslations("HomePage");
  const now = new Date();
  const hourVN = (now.getUTCHours() + 7) % 24;
  let greeting = t("greeting_morning");

  if (hourVN >= 12 && hourVN < 18) {
    greeting = t("greeting_afternoon");
  } else if (hourVN >= 18 || hourVN < 5) {
    greeting = t("greeting_evening");
  }

  return displayName ? `${greeting}, ${displayName}` : greeting;
}

export const convertPhoneNumber = (phone: string): string => {
  let p = phone.replace(/\s+/g, '');
  if (p.startsWith('+84')) return '0' + p.slice(3);
  if (p.startsWith('84')) return '0' + p.slice(2);
  if (/^\d{9}$/.test(p)) return '0' + p;
  return p;
};