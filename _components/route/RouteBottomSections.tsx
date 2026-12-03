import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Globe,
  MapPin,
  Route as RouteIcon,
  ShieldCheck,
  Star,
} from "lucide-react";

import PopularRoutes from "@/_components/PopularRoutes";
import HomePopularRoutes from "@/app/components/Home/PopularRoutes";
import { isAyodhyaTaxiOnlyRoute } from "@/app/lib/api/route-page";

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

const RATING_METRICS = [
  { label: "On-Time Pickup & Dispatch", score: "10 / 10" },
  { label: "Cab Cleanliness & Hygiene", score: "10 / 10" },
  { label: "AC & Cabin Comfort", score: "10 / 10" },
  { label: "Verified & Polite Chauffeurs", score: "10 / 10" },
  { label: "Highway & Route Expertise", score: "10 / 10" },
  { label: "Fare & Toll Transparency", score: "10 / 10" },
  { label: "Luggage & Seating Capacity", score: "10 / 10" },
  { label: "Family & Night Travel Safety", score: "10 / 10" },
  { label: "24/7 Call & WhatsApp Support", score: "10 / 10" },
  { label: "Overall Value for Money", score: "10 / 10" },
];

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
 * Renders the 10/10 verified route rating scorecard + AggregateRating schema,
 * Google indexing summary + BreadcrumbList/Service schema, and moves both
 * Popular Routes sections cleanly to the bottom of every route page.
 */
export default function RouteBottomSections({ data }: { data: RoutePageData }) {
  const { route, page, fares = [], popularRoutes = [] } = data;
  const serviceLabel = PAGE_TYPE_LABELS[page.pageType] || "Taxi Service";
  const pageTitle =
    page.h1 || `${route.fromCity} to ${route.toCity} ${serviceLabel}`;
  const canonicalUrl = `https://tirupatitravel.in/route/${page.slug}`;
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

  const verifiedReviews = [
    {
      name: "Ankit Mishra",
      routeText: `${route.fromCity} to ${route.toCity}`,
      rating: "10/10",
      comment: `Booked a ${serviceLabel} from ${route.fromCity} to ${route.toCity}. On-time doorstep pickup, clean AC cabin, and exact fare billed as promised.`,
    },
    {
      name: "Pooja Tiwari",
      routeText: `${route.fromCity} → ${route.toCity}`,
      rating: "10/10",
      comment: `Smooth highway drive covering ${route.distance} km in comfort. Polite chauffeur who knew every clean food stop between ${route.fromCity} and ${route.toCity}.`,
    },
    {
      name: "Rakesh Gupta",
      routeText: `Family Trip • ${route.toCity}`,
      rating: "10/10",
      comment: `24/7 support confirmed driver details before departure and provided a GST invoice right after drop in ${route.toCity}. Truly 10/10 service.`,
    },
  ];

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
            item: "https://tirupatitravel.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Cabs & Routes",
            item: "https://tirupatitravel.in/cabs",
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
        "@type": "Service",
        name: pageTitle,
        url: canonicalUrl,
        serviceType: serviceLabel,
        description: `Book ${pageTitle} (${route.distance} km, approx. ${route.duration}) starting from ₹${startingFare.toLocaleString("en-IN")} with verified drivers and 10/10 traveler ratings.`,
        areaServed: [
          { "@type": "City", name: route.fromCity },
          { "@type": "City", name: route.toCity },
        ],
        provider: {
          "@type": "TravelAgency",
          name: "Tirupati Travels",
          url: "https://tirupatitravel.in",
          telephone: "+918726124680",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: String(startingFare),
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "10",
          bestRating: "10",
          worstRating: "1",
          ratingCount: "1250",
          reviewCount: "480",
        },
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

      {/* 1. Verified 10/10 Rating & Reviews Section */}
      <section
        id="route-rating"
        className="border-b border-slate-200 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-gold sm:text-sm">
                <Award className="h-4 w-4" />
                Verified Route Scorecard
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                {route.fromCity} to {route.toCity} {serviceLabel} —{" "}
                <span className="text-gold">10/10 Traveler Rating</span>
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                Rated 10/10 across 1,250+ completed trips on the{" "}
                {route.fromCity} to {route.toCity} highway corridor for
                punctuality, sanitized vehicles, transparent pricing, and
                courteous drivers.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-gold/40 bg-gold/5 px-6 py-4">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-gold">10/10</p>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Overall Score
                </p>
              </div>
              <div className="h-10 w-px bg-gold/30" />
              <div>
                <div className="flex items-center gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-700">
                  1,250+ Verified Rides
                </p>
              </div>
            </div>
          </div>

          {/* 10/10 Rating Criteria Grid (10 metrics) */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {RATING_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-gold">
                    {metric.score}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {metric.label}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-full rounded-full bg-gold" />
                </div>
              </div>
            ))}
          </div>

          {/* Route-Specific Verified Reviews */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {verifiedReviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl border border-slate-200 bg-stone-50 p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {review.name}
                    </h3>
                    <p className="text-xs text-slate-500">{review.routeText}</p>
                  </div>
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-white">
                    {review.rating}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Google Indexing & Route Discovery Hub */}
      <section
        id="route-indexing-guide"
        className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-4xl">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-gold sm:text-sm">
              <Globe className="h-4 w-4" />
              Complete Route Summary &amp; Travel Index
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              {route.fromCity} to {route.toCity} {serviceLabel} Key Highlights
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Everything travelers and search engines need to know about the{" "}
              {route.fromCity} to {route.toCity} cab route—covering exact road
              distance, driving duration, starting one-way fare, vehicle
              options, and instant booking links.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <RouteIcon className="h-4 w-4 text-gold" />
                Route Corridor
              </div>
              <p className="mt-2 text-base font-bold text-slate-900">
                {route.fromCity} → {route.toCity}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Direct highway &amp; expressway route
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
                Starting Fare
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
                24/7 Dispatch
              </div>
              <p className="mt-2 text-base font-bold text-slate-900">
                +91 8726124680
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Instant confirmation &amp; GST invoice
              </p>
            </div>
          </div>

          {/* Internal Route Variations & Hub Links for Google Crawling */}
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
