import type { Metadata } from "next";
import { SITE_CONFIG } from "../constants/siteConfig";

export const metadata: Metadata = {
  title: "Hotels in India | Affordable Stays & 10% Off | Tirupati Travels",
  description:
    "Find and book verified hotels across India with affordable stays, comfortable rooms, transparent pricing, and 24/7 booking support. Explore budget, family, and luxury hotels in Delhi, Mumbai, Jaipur, Goa, and more.",
  keywords: [
    "hotel booking India",
    "affordable hotels in India",
    "budget hotels",
    "luxury resorts India",
    "family hotels",
    "Tirupati Travels hotels",
    "online hotel booking",
    "verified stays India",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/hotel`,
  },
  openGraph: {
    title: "Hotels in India | Affordable Stays & 10% Off | Tirupati Travels",
    description:
      "Book comfortable, verified hotels across India with transparent pricing, flexible check-in options, and dedicated customer support.",
    url: `${SITE_CONFIG.siteUrl}/hotel`,
    siteName: SITE_CONFIG.brandName,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/GrandHotelNewDelhi.jpg",
        width: 1200,
        height: 630,
        alt: "Verified Hotels Across India - Tirupati Travels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotels in India | Affordable Stays & 10% Off | Tirupati Travels",
    description:
      "Discover verified budget, family, business, and luxury hotels across India with Tirupati Travels.",
    images: ["/GrandHotelNewDelhi.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HotelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
