import Link from "next/link";
import {
  Building2,
  Calendar,
  Clock,
  Compass,
  FileCheck2,
  Globe,
  MapPin,
  MessageSquareQuote,
  Route as RouteIcon,
  ShieldCheck,
  Star,
} from "lucide-react";

import PopularRoutes from "@/_components/PopularRoutes";
import HomePopularRoutes from "@/app/components/Home/PopularRoutes";
import { isAyodhyaTaxiOnlyRoute } from "@/app/lib/api/route-page";
import { SITE_CONFIG } from "@/app/constants/siteConfig";
import { testimonials } from "@/app/constants/testimonials";
import { getRouteDetails } from "@/app/lib/api/route-data/route-details-helper";

export interface RouteVehicleItem {
  slug: string;
  name: string;
  pageType: string;
  brand: string;
  cabType: string;
  passengerCapacity: number;
  luggageCapacity: number;
  image: string;
  airCondition: boolean;
  fuelType: string;
  transmission: string;
  perKm: number;
}

export interface RouteFareItem {
  _id: string;
  vehicleId: string;
  vehicleName: string;
  oneWayPrice: number;
  roundTripPrice: number;
}

export interface RoutePageData {
  route: {
    slug: string;
    fromCity: string;
    toCity: string;
    distance: number;
    duration: string;
  };
  page: {
    _id?: string;
    slug: string;
    pageType: string;
    h1?: string;
  };
  vehicles: RouteVehicleItem[];
  vehicle?: RouteVehicleItem;
  fares: RouteFareItem[];
  popularRoutes?: Array<{
    from: string;
    to: string;
    distance: string;
    duration: string;
    fare: number;
    tag?: string;
  }>;
}

const PAGE_TYPE_LABELS: Record<string, string> = {
  taxi: "Taxi Service",
  "taxi-fare": "Taxi Fare",
  "one-way-taxi": "One Way Taxi",
  "suv-taxi": "SUV Taxi",
  "taxi-contact-number": "Taxi Contact Number",
  "distance-travel-time": "Distance & Travel Time",
  "sedan-taxi": "Sedan Taxi",
  "dzire-taxi": "Swift Dzire Taxi",
  "amaze-taxi": "Honda Amaze Taxi",
  "etios-taxi": "Toyota Etios Taxi",
  "ertiga-taxi": "Maruti Ertiga Taxi",
  "innova-crysta-taxi": "Innova Crysta Taxi",
  "tempo-traveller": "Tempo Traveller",
  "luxury-tempo-traveller": "Luxury Tempo Traveller",
  "12-seater-tempo-traveller": "12 Seater Tempo Traveller",
  "16-seater-tempo-traveller": "16 Seater Tempo Traveller",
  "20-seater-tempo-traveller": "20 Seater Tempo Traveller",
  "24-seater-tempo-traveller": "24 Seater Tempo Traveller",
  "urbania-rental": "Force Urbania Rental",
};

const ROUTE_VARIATION_LINKS = [
  { suffix: "-taxi", label: "Taxi Service" },
  { suffix: "-taxi-fare", label: "Taxi Fare" },
  { suffix: "-one-way-taxi", label: "One Way Cab" },
  { suffix: "-sedan-taxi", label: "Sedan Cab" },
  { suffix: "-suv-taxi", label: "SUV Cab" },
  { suffix: "-innova-crysta-taxi", label: "Innova Crysta" },
  { suffix: "-tempo-traveller", label: "Tempo Traveller" },
  { suffix: "-urbania-rental", label: "Force Urbania" },
  { suffix: "-distance-travel-time", label: "Distance & Time" },
  { suffix: "-taxi-contact-number", label: "Contact Number" },
];

/**
 * Renders dated, linkable customer trip reviews (#reviews), GST/registration details,
 * TaxiService + LocalBusiness + Offer + BreadcrumbList + Review JSON-LD,
 * and moves Popular Routes cleanly to the bottom of every route page.
 */
export default function RouteBottomSections({ data }: { data: RoutePageData }) {
  const { route, page, fares = [], popularRoutes = [] } = data;
  const serviceLabel = PAGE_TYPE_LABELS[page.pageType] || "Taxi Service";
  const pageTitle =
    page.h1 || `${route.fromCity} to ${route.toCity} ${serviceLabel}`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/route/${page.slug}`;
  const routeDetails = getRouteDetails(
    route.fromCity,
    route.toCity,
    route.distance,
    route.duration,
  );
  const lowestFare =
    fares.length > 0
      ? Math.min(
          ...fares
            .map((f) => Number(f.oneWayPrice || 0))
            .filter((price) => price > 0),
        )
      : 1499;
  const startingFare = Number.isFinite(lowestFare) ? lowestFare : 1499;

  const isRestrictedAyodhya = isAyodhyaTaxiOnlyRoute(route.slug);
  const availableVariations = isRestrictedAyodhya
    ? [{ suffix: "-taxi", label: "Taxi Service" }]
    : ROUTE_VARIATION_LINKS;

  const reviewEntities = testimonials.slice(0, 3);

  const routeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Cabs & Routes",
            item: `${SITE_CONFIG.siteUrl}/cabs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: pageTitle,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": ["TaxiService", "LocalBusiness"],
        name: `${SITE_CONFIG.brandName} — ${pageTitle}`,
        url: canonicalUrl,
        image: SITE_CONFIG.defaultOgImageAbsolute,
        telephone: SITE_CONFIG.phoneHref.replace("tel:", ""),
        email: SITE_CONFIG.email,
        priceRange: "₹₹",
        serviceType: serviceLabel,
        description: `Book ${pageTitle} (${route.distance} km, approx. ${route.duration} via ${routeDetails.highway}) starting from ₹${startingFare.toLocaleString("en-IN")} with verified drivers and GST invoicing.`,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.headOfficeAddress,
          addressLocality: "Varanasi",
          addressRegion: "UP",
          postalCode: "221001",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: route.fromCity },
          { "@type": "City", name: route.toCity },
        ],
        offers: {
          "@type": "Offer",
          name: `${route.fromCity} to ${route.toCity} One-Way ${serviceLabel}`,
          priceCurrency: "INR",
          price: String(startingFare),
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
        review: reviewEntities.map((rev) => ({
          "@type": "Review",
          "@id": `${canonicalUrl}#review-${rev.id}`,
          author: {
            "@type": "Person",
            name: rev.name,
          },
          datePublished: rev.date,
          reviewBody: rev.review,
          reviewRating: {
            "@type": "Rating",
            ratingValue: String(rev.rating),
            bestRating: "5",
            worstRating: "1",
          },
        })),
      },
    ],
  };

  return (
    <>
      {/* Structured Data for Google Rich Results & Indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(routeStructuredData),
        }}
      />

      {/* 1. Dated, Linkable Customer Trip Reviews (#reviews) */}
      <section
        id="reviews"
        className="border-b border-slate-200 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-gold sm:text-sm">
                <MessageSquareQuote className="h-4 w-4" />
                Recent Customer Trip Feedback
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                Verified Passenger Reviews on Outstation Routes
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                Recent feedback shared by intercity passengers travelling with{" "}
                {SITE_CONFIG.brandName} across Uttar Pradesh and North India
                corridors.
              </p>
            </div>
            <Link
              href="/contact-us"
              className="inline-flex w-fit items-center rounded-full border border-gold/40 bg-gold/5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-white"
            >
              Share Trip Feedback
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviewEntities.map((review) => (
              <article
                key={review.id}
                id={`review-${review.id}`}
                className="flex flex-col rounded-2xl border border-slate-200 bg-stone-50 p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold" />
                    ))}
                  </div>
                  <time
                    dateTime={review.date}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500"
                  >
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    {review.dateLabel}
                  </time>
                </div>

                <p className="mt-4 flex-1 text-sm leading-6 text-slate-700">
                  &ldquo;{review.review}&rdquo;
                </p>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      {review.name}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {review.location}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-600">
                      {review.vehicle}
                    </span>
                    <Link
                      href={review.routeHref}
                      className="font-semibold text-gold hover:underline"
                    >
                      {review.routeLabel} →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Route Corridor & Business Registration Summary */}
      <section
        id="route-indexing-guide"
        className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-4xl">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-gold sm:text-sm">
              <Globe className="h-4 w-4" />
              Complete Route Summary &amp; Operator Credentials
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              {route.fromCity} to {route.toCity} {serviceLabel} Key Highlights
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Verified route summary covering highway numbers (
              {routeDetails.highway}), towns en route (
              {routeDetails.intermediateTowns.join(", ")}), estimated tolls (
              {routeDetails.tollEstimate}), and starting fares.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <RouteIcon className="h-4 w-4 text-gold" />
                Highway Corridor
              </div>
              <p className="mt-2 text-sm font-bold text-slate-900">
                {routeDetails.highway}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Tolls: {routeDetails.tollEstimate}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Compass className="h-4 w-4 text-gold" />
                Distance &amp; Time
              </div>
              <p className="mt-2 text-base font-bold text-slate-900">
                {route.distance} km • {route.duration}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Door-to-door private AC travel
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Clock className="h-4 w-4 text-gold" />
                Starting One-Way Fare
              </div>
              <p className="mt-2 text-base font-bold text-gold">
                From ₹{startingFare.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Includes fuel, AC &amp; driver allowance
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <ShieldCheck className="h-4 w-4 text-gold" />
                24/7 Dispatch Desk
              </div>
              <p className="mt-2 text-base font-bold text-slate-900">
                {SITE_CONFIG.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-slate-500">{SITE_CONFIG.email}</p>
            </div>
          </div>

          {/* Operator Registration & GST Billing Strip */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Building2 className="h-4 w-4 text-gold" />
                {SITE_CONFIG.brandName} Offices
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                <strong>Head Office:</strong> {SITE_CONFIG.headOfficeAddress}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                <strong>Ayodhya Desk:</strong>{" "}
                {SITE_CONFIG.ayodhyaBranchAddress}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <FileCheck2 className="h-4 w-4 text-gold" />
                GST Billing &amp; Commercial Permits
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                {SITE_CONFIG.gstSummary}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                {SITE_CONFIG.registrationNote}
              </p>
            </div>
          </div>

          {/* Internal Route Variations & Hub Links */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-bold text-slate-900">
              Explore {route.fromCity} to {route.toCity} Cab Options &amp;
              Related Services
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {availableVariations.map((variant) => (
                <Link
                  key={variant.suffix}
                  href={`/route/${route.slug}${variant.suffix}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-gold hover:text-gold"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {route.fromCity} to {route.toCity} {variant.label}
                </Link>
              ))}
              <Link
                href="/cabs"
                className="inline-flex items-center rounded-full border border-gold/40 bg-gold/5 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-white"
              >
                All Cab Services
              </Link>
              <Link
                href="/onewaytaxi"
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-gold hover:text-gold"
              >
                One Way Taxi Hub
              </Link>
              <Link
                href="/hotel"
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-gold hover:text-gold"
              >
                Hotels Across India
              </Link>
              <Link
                href="/packages"
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-gold hover:text-gold"
              >
                India Tour Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Routes Moved to Bottom */}
      {popularRoutes && popularRoutes.length > 0 && (
        <PopularRoutes
          routes={popularRoutes}
          from={route.fromCity}
          to={route.toCity}
          pagetype={page.pageType}
        />
      )}
      <HomePopularRoutes />
    </>
  );
}
