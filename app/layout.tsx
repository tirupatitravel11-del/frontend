import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Toast from "./utils/Toast";
import WhatsAppFloat from "@/_components/WhatsAppFloat";
import { SITE_CONFIG } from "./constants/siteConfig";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: `${SITE_CONFIG.brandName} | Taxi, Tempo Traveller, Hotel & Tour Booking in India`,
  description:
    "Book verified taxis, tempo travellers, Force Urbania vans, hotels, and tour packages across India with Tirupati Travels. Transparent fares, GST billing, and 24/7 support.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} | Taxi & Cab Booking Service in India`,
    description:
      "Book taxis, hotels, and tour packages across India with transparent pricing and 24/7 support.",
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brandName} Cab & Travel Service`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} | Taxi & Cab Booking Service in India`,
    description:
      "Reliable local, outstation, airport transfer, Tempo Traveller, hotel, and tour package booking across India.",
    images: [SITE_CONFIG.defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <div className="site-wrapper">
          <Navbar />
        {children}
        <Toast />
        <Footer />

        <WhatsAppFloat />
        {/* <MobileStickyBar /> */}
        </div>
        
      </body>
    </html>
  );
}
