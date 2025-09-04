import moment from "moment";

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
