import type { Metadata } from "next";

const SITE_URL = "https://tirupatitravel.in";

type SeoMetadataInput = {
  primaryKeyword: string;
  description: string;
  price: string;
  offer?: string;
  cta?: string;
  customTitle?: string;
  canonicalPath?: string;
  keywords?: string[];
};

export function createSeoMetadata({
  primaryKeyword,
  description,
  price,
  cta = "Book Now",
  customTitle,
  canonicalPath,
  keywords,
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
          openGraph: {
            title,
            description: `${description}`,
            url: canonicalUrl,
            siteName: "Tirupati Travels",
            type: "website",
            locale: "en_IN",
          },
          twitter: {
            card: "summary_large_image",
            title,
            description: `${description}`,
          },
        }
      : {}),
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
