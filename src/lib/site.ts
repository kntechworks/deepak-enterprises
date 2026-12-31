export const SITE_NAME = "Deepak Enterprises";
export const SITE_HOST = "deepakenterprise.in";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE_HOST}`).replace(/\/$/, "");

export const DEFAULT_TITLE = "Deepak Enterprises | Furniture & Electronics in Saila Khurd, Punjab";
export const DEFAULT_DESCRIPTION =
  "Furniture and home electronics from Deepak Enterprises on Main Market, Saila Khurd, Punjab 144529. Browse sofas, beds, dining, televisions, refrigerators and appliances, then enquire on WhatsApp.";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
