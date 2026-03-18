export const SITE_NAME = "Enkode";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://enkodelearn.com").replace(/\/$/, "");

export function toAbsoluteUrl(path = "/") {
  if (!path) {
    return SITE_URL;
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
