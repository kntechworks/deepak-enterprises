import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Deepak Enterprises, furniture and electronics in Saila Khurd, Punjab",
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  index?: boolean;
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  index = true,
  absoluteTitle = false,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image
    ? { url: image, alt: title }
    : OG_IMAGE;
  const resolvedTitle = absoluteTitle ? { absolute: title } : title;

  return {
    title: resolvedTitle,
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: false },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      images: [image || OG_IMAGE.url],
    },
  };
}

export function rootMetadata(): Metadata {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "Deepak Enterprises | Furniture & Electronics Catalogue",
      template: "%s | Deepak Enterprises",
    },
    description:
      "Browse the Deepak Enterprises catalogue of furniture and home electronics from Saila Khurd, Punjab, India. Enquire on WhatsApp for the current price.",
    applicationName: SITE_NAME,
    keywords: [
      "Deepak Enterprises",
      "furniture shop Saila Khurd",
      "electronics store Saila Khurd",
      "furniture Hoshiarpur",
      "sofa bed dining Saila Khurd",
      "television refrigerator washing machine Punjab",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "shopping",
    alternates: { canonical: SITE_URL },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: {
      title: "Deepak Enterprises | Furniture & Electronics Catalogue",
      description: "Furniture and home electronics from Saila Khurd, Punjab, India. Browse the catalogue and enquire on WhatsApp.",
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: "Deepak Enterprises | Furniture & Electronics Catalogue",
      description: "Furniture and home electronics from Saila Khurd, Punjab, India. Browse the catalogue and enquire on WhatsApp.",
      images: [OG_IMAGE.url],
    },
    ...(google ? { verification: { google } } : {}),
  };
}
