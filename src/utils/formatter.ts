export function textSliceLimit(item: string, limit: number, isNotDot?: boolean) {
  if (item && item.length > limit) {
    if (isNotDot) {
      return item.slice(0, limit);
    }

    return item.slice(0, limit) + "...";
  }

  return item;
}
