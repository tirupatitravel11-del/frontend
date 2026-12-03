import type { Metadata } from "next";
import { getDestinationMeta } from "@/app/constants/packageDestinations";
import { SITE_CONFIG } from "@/app/constants/siteConfig";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = getDestinationMeta(slug);
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/packages/${meta.slug}`;

  return {
    title: `${meta.name} Tour Packages | Starting ${meta.startingPrice} | ${SITE_CONFIG.brandName}`,
    description: `${meta.seoOverview} Best time to visit: ${meta.bestTime}. Book customizable ${meta.name} holiday packages with hotels and private cabs.`,
    keywords: [
      `${meta.name} tour packages`,
      `${meta.name} holiday packages`,
      `${meta.name} trip itinerary`,
      `${meta.name} sightseeing packages`,
      `${SITE_CONFIG.brandName} packages`,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${meta.name} Tour Packages | ${SITE_CONFIG.brandName}`,
      description: meta.seoOverview,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: SITE_CONFIG.defaultOgImage,
          width: 1200,
          height: 630,
          alt: `${meta.name} Tour Packages - ${SITE_CONFIG.brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.name} Tour Packages | ${SITE_CONFIG.brandName}`,
      description: meta.seoOverview,
      images: [SITE_CONFIG.defaultOgImage],
    },
  };
}

export default function PackageSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
