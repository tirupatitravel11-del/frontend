import type { Metadata } from "next";
import { SITE_CONFIG } from "../constants/siteConfig";

export const metadata: Metadata = {
  title: "India Travel Experiences | Guided Tours & Activities | Tirupati Travels",
  description:
    "Discover curated travel experiences across India, including temple darshan visits, heritage walks, backwater boat rides, mountain adventures, food tours, and local sightseeing with Tirupati Travels.",
  keywords: [
    "India travel experiences",
    "guided tours India",
    "temple visit experiences",
    "cultural tours India",
    "sightseeing activities",
    "adventure experiences India",
    "Tirupati Travels experiences",
    "curated trips India",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/experiences`,
  },
  openGraph: {
    title: "India Travel Experiences | Guided Tours & Activities | Tirupati Travels",
    description:
      "Immerse yourself in authentic Indian travel experiences—spiritual tours, heritage walks, coastal adventures, and guided sightseeing curated by local experts.",
    url: `${SITE_CONFIG.siteUrl}/experiences`,
    siteName: SITE_CONFIG.brandName,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/services_darshan.jpg",
        width: 1200,
        height: 630,
        alt: "India Travel Experiences - Tirupati Travels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "India Travel Experiences | Guided Tours & Activities | Tirupati Travels",
    description:
      "Explore handcrafted cultural, spiritual, culinary, and adventure travel experiences across India.",
    images: ["/services_darshan.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ExperiencesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
