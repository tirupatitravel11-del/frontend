import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "India Tour Packages | 10% Off | Custom Holiday Trips | Tirupati Travels",
  description:
    "Explore customizable India tour packages with hotel stays, daily meals, private cab transfers, Tempo Travellers, temple visits, and sightseeing across Kashmir, Kerala, Goa, Rajasthan, Himachal, and Ladakh.",
  keywords: [
    "India tour packages",
    "holiday packages India",
    "custom tour packages",
    "family holiday packages",
    "honeymoon tour packages India",
    "pilgrimage tour packages",
    "Tirupati Travels packages",
    "group tour packages India",
  ],
  alternates: {
    canonical: "https://tirupatitravel.in/packages",
  },
  openGraph: {
    title: "India Tour Packages | 10% Off | Custom Holiday Trips | Tirupati Travels",
    description:
      "Book thoughtfully planned India holiday packages with verified hotels, private cabs, sightseeing, and flexible itineraries from Tirupati Travels.",
    url: "https://tirupatitravel.in/packages",
    siteName: "Tirupati Travels",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "India Tour Packages | 10% Off | Custom Holiday Trips | Tirupati Travels",
    description:
      "Plan family vacations, honeymoon trips, spiritual yatras, and group tours across India with Tirupati Travels.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PackagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
