import type { Metadata } from "next";
import { SITE_CONFIG } from "@/app/constants/siteConfig";

const SITE_URL = SITE_CONFIG.siteUrl;

type SeoMetadataInput = {
  primaryKeyword: string;
  description: string;
  price: string;
  offer?: string;
  cta?: string;
  customTitle?: string;
  canonicalPath?: string;
  keywords?: string[];
  ogImage?: string;
};

export function createSeoMetadata({
  primaryKeyword,
  description,
  price,
  cta = "Book Now",
  customTitle,
  canonicalPath,
  keywords,
  ogImage = SITE_CONFIG.defaultOgImage,
}: SeoMetadataInput): Metadata {
  let title = customTitle;

  if (!title) {
    const cleanPrice = price
      ? price
          .replace(/^from\s+/i, "")
          .replace(/\/km$/i, "/KM")
          .replace(/\/day$/i, "/Day")
          .replace(/\/trip$/i, "/Trip")
      : "";

    if (cleanPrice && cta) {
      title = `${primaryKeyword} @ ${cleanPrice} – ${cta}`;
    } else if (cleanPrice) {
      title = `${primaryKeyword} @ ${cleanPrice}`;
    } else if (cta) {
      title = `${primaryKeyword} – ${cta}`;
    } else {
      title = primaryKeyword;
    }
  }

  const canonicalUrl = canonicalPath
    ? `${SITE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`
    : undefined;

  return {
    title,
    description: `${description}`,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(canonicalUrl
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),
    openGraph: {
      title,
      description: `${description}`,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      siteName: SITE_CONFIG.brandName,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: `${description}`,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },
  };
}
