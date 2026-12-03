import type { Metadata } from "next";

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
    canonical: "https://tirupatitravel.in/experiences",
  },
  openGraph: {
    title: "India Travel Experiences | Guided Tours & Activities | Tirupati Travels",
    description:
      "Immerse yourself in authentic Indian travel experiences—spiritual tours, heritage walks, coastal adventures, and guided sightseeing curated by local experts.",
    url: "https://tirupatitravel.in/experiences",
    siteName: "Tirupati Travels",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "India Travel Experiences | Guided Tours & Activities | Tirupati Travels",
    description:
      "Explore handcrafted cultural, spiritual, culinary, and adventure travel experiences across India.",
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
