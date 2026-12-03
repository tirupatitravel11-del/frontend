import type { Metadata } from "next";
import { getDestinationMeta } from "@/app/constants/packageDestinations";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = getDestinationMeta(slug);
  const canonicalUrl = `https://tirupatitravel.in/packages/${meta.slug}`;

  return {
    title: `${meta.name} Tour Packages | Starting ${meta.startingPrice} | Tirupati Travels`,
    description: `${meta.seoOverview} Best time to visit: ${meta.bestTime}. Book customizable ${meta.name} holiday packages with hotels and private cabs.`,
    keywords: [
      `${meta.name} tour packages`,
      `${meta.name} holiday packages`,
      `${meta.name} trip itinerary`,
      `${meta.name} sightseeing packages`,
      "Tirupati Travels packages",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${meta.name} Tour Packages | Tirupati Travels`,
      description: meta.seoOverview,
      url: canonicalUrl,
      siteName: "Tirupati Travels",
      type: "website",
      locale: "en_IN",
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
