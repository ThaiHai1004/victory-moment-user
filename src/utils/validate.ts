export const isHtmlContentValidRegex = (htmlContent: string): boolean => {
  if (!htmlContent || htmlContent.trim() === "") {
    return false;
  }

  const cleanContent = htmlContent
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-zA-Z0-9#]+;/g, "")
    .trim();

  return cleanContent.length > 0;
};
