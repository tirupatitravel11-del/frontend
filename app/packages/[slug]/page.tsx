"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Route,
  Sparkles,
  Users,
} from "lucide-react";

import {
  destinationDetails,
  getDestinationMeta,
  getFallbackPackagesForCity,
  normalizeDestinationSlug,
} from "../../constants/packageDestinations";

interface CityInfo {
  slug?: string;
  cityName?: string;
}

interface PackageCardItem {
  _id?: string;
  id?: string | number;
  title: string;
  slug: string;
  featuredImage?: string;
  days?: number;
  duration?: string;
  startingPrice?: string | number;
  groupSize?: string;
  shortDescription?: string;
  tags?: string[];
}

async function getData(slug: string): Promise<{
  city: CityInfo | null;
  packages: PackageCardItem[];
  pagination: {
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    limit: number;
    totalPackages: number;
    totalPages: number;
  } | null;
}> {
  try {
    const apiUrl = `${process.env.apiUrl}/api/package/${slug}`;
    const response = await axios.get(apiUrl, {
      withCredentials: true,
    });

    return {
      city: response.data.city || null,
      packages: Array.isArray(response.data.data) ? response.data.data : [],
      pagination: response.data.pagination || null,
    };
  } catch (error) {
    console.error("GET PAGE API ERROR:", error);
    return {
      city: null,
      packages: [],
      pagination: null,
    };
  }
}

const tagColors = [
  "border-pink-200 bg-pink-50 text-pink-600",
  "border-amber-200 bg-amber-50 text-amber-700",
  "border-emerald-200 bg-emerald-50 text-emerald-600",
  "border-sky-200 bg-sky-50 text-sky-600",
  "border-violet-200 bg-violet-50 text-violet-600",
  "border-rose-200 bg-rose-50 text-rose-600",
  "border-lime-200 bg-lime-50 text-lime-700",
  "border-cyan-200 bg-cyan-50 text-cyan-700",
];

export default function PackageDetailsPage() {
  const params = useParams();
  const rawSlug = String(params?.slug || "").toLowerCase();
  const normalizedSlug = normalizeDestinationSlug(rawSlug);
  const destinationMeta = useMemo(
    () => getDestinationMeta(rawSlug),
    [rawSlug],
  );

  const [crmPackages, setCrmPackages] = useState<PackageCardItem[]>([]);
  const [city, setCity] = useState<CityInfo | null>(null);
  const [loadedSlug, setLoadedSlug] = useState<string>("");
  const loading = Boolean(rawSlug) && loadedSlug !== rawSlug;
  const [pagination, setPagination] = useState({
    currentPage: 1,
    hasNextPage: false,
    hasPreviousPage: false,
    limit: 9,
    totalPackages: 0,
    totalPages: 1,
  });

  useEffect(() => {
    if (!rawSlug) return;
    let active = true;

    getData(rawSlug)
      .then((result) => {
        if (!active) return;
        setCity(result.city);
        setCrmPackages(result.packages);
        if (result.pagination) {
          setPagination(result.pagination);
        }
      })
      .finally(() => {
        if (active) setLoadedSlug(rawSlug);
      });

    return () => {
      active = false;
    };
  }, [rawSlug]);

  const fallbackPackages = useMemo(
    () => getFallbackPackagesForCity(rawSlug),
    [rawSlug],
  );

  const packages = useMemo(() => {
    const seenTitles = new Set(
      crmPackages.map((item) => String(item.title || "").trim().toLowerCase()),
    );
    const mergedFallback = fallbackPackages.filter(
      (item) => !seenTitles.has(item.title.trim().toLowerCase()),
    );
    return [...crmPackages, ...mergedFallback];
  }, [crmPackages, fallbackPackages]);

  const resolvedCitySlug = city?.slug || destinationMeta.slug || normalizedSlug;
  const displayCityName = city?.cityName || destinationMeta.name;

  const otherDestinations = useMemo(
    () =>
      destinationDetails
        .filter((item) => item.slug !== destinationMeta.slug)
        .slice(0, 6),
    [destinationMeta.slug],
  );

  return (
    <section
      id="packages-section"
      className="relative overflow-hidden bg-linear-to-b from-stone-50 to-white py-16 md:py-24"
    >
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(214 211 209) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 shadow-sm transition hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All India Tour Packages
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            {destinationMeta.packageCount}
          </span>
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900 md:text-5xl">
            Holiday Packages for{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-gold">{displayCityName}</span>
              <span className="absolute inset-x-0 bottom-1 z-0 h-3 bg-gold/10" />
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-stone-600">
            {destinationMeta.seoOverview}
          </p>
        </div>

        {/* Destination Related Details Summary Card */}
        <div className="mb-12 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-stone-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Starting Price
              </p>
              <p className="mt-1.5 text-2xl font-bold text-gold">
                {destinationMeta.startingPrice}
              </p>
              <p className="mt-0.5 text-xs text-stone-500">Per person approx.</p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Ideal Duration
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-lg font-bold text-stone-900">
                <Clock className="h-4 w-4 text-gold" />
                {destinationMeta.idealDuration}
              </p>
              <p className="mt-0.5 text-xs text-stone-500">
                {destinationMeta.tripType}
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Best Time to Visit
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-lg font-bold text-stone-900">
                <CalendarDays className="h-4 w-4 text-gold" />
                {destinationMeta.bestTime}
              </p>
              <p className="mt-0.5 text-xs text-stone-500">
                Peak sightseeing weather
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Key Route Stops
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-sm font-semibold text-stone-900">
                <Route className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{destinationMeta.route.join(" → ")}</span>
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Top Highlights:
              </span>
              {destinationMeta.highlights.map((spot) => (
                <span
                  key={spot}
                  className="rounded-full border border-stone-200 bg-slate-50 px-3 py-1 text-xs font-medium text-stone-700"
                >
                  {spot}
                </span>
              ))}
            </div>

            <a
              href={`https://wa.me/918726124680?text=${encodeURIComponent(`Hello Tirupati Travels, I want to enquire about ${displayCityName} tour packages.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-gold/90"
            >
              Get Custom {displayCityName} Quote
            </a>
          </div>
        </div>

        {loading && packages.length === 0 && (
          <p role="status" className="mb-8 text-center text-sm text-stone-600">
            Loading {displayCityName} packages...
          </p>
        )}

        {/* Cards Grid - 3 columns */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <Link
              href={`/packages/${resolvedCitySlug}/${item.slug}`}
              key={item._id || item.id || item.slug}
              className="group relative block"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-2xl hover:shadow-gold/20">
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={item.featuredImage}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-stone-900/70 via-stone-900/20 to-transparent" />

                  {/* Duration Badge */}
                  <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-stone-900/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <Clock className="h-3.5 w-3.5" />
                    {item.duration || `${item.days} days`}
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-3 left-3 rounded-xl bg-linear-to-r from-gold to-[#c88912] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-stone-900/30">
                    From {item.startingPrice}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  {/* Title */}
                  <h2 className="text-lg font-bold leading-tight text-stone-900 transition-colors group-hover:text-gold">
                    {item.title}
                  </h2>

                  {/* Package Meta Info */}
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600">
                      <Users className="h-3.5 w-3.5" />
                      {item.groupSize || "2-8 people"}
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.days} days
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600">
                    {item.shortDescription}
                  </p>

                  {/* Tags & CTA */}
                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags?.slice(0, 2).map((tag: string, idx: number) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-3 py-1 text-xs font-medium ${
                            tagColors[idx % tagColors.length]
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                      {item.tags && item.tags.length > 2 && (
                        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-400">
                          +{item.tags.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="flex items-center gap-1 text-sm font-bold text-gold transition-all group-hover:gap-2">
                      View Details
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {!loading && packages.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-stone-300 bg-white p-12 text-center">
            <p className="text-lg font-semibold text-stone-700">
              Custom {displayCityName} Packages Available
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Contact Tirupati Travels for a tailored itinerary, hotel stays,
              and private cab transfers for {displayCityName}.
            </p>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="mt-10">
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
              <button
                type="button"
                disabled={!pagination.hasPreviousPage}
                className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all md:w-auto ${
                  !pagination.hasPreviousPage
                    ? "cursor-not-allowed bg-stone-100 text-stone-400"
                    : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-gold hover:text-white hover:ring-gold hover:shadow-lg"
                }`}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <div className="text-center">
                <p className="text-sm font-semibold text-stone-700">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  {pagination.totalPackages} packages
                </p>
              </div>

              <button
                type="button"
                disabled={!pagination.hasNextPage}
                className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all md:w-auto ${
                  !pagination.hasNextPage
                    ? "cursor-not-allowed bg-stone-100 text-stone-400"
                    : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-gold hover:text-white hover:ring-gold hover:shadow-lg"
                }`}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Explore Other Popular Destinations */}
        <div className="mt-16 rounded-3xl border border-stone-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-stone-900">
            Explore More Popular Destinations
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Click any destination to view its packages, itineraries, and pricing.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherDestinations.map((dest) => (
              <Link
                key={dest.slug}
                href={`/packages/${dest.slug}`}
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm transition hover:border-gold hover:shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-gold" />
                  <div>
                    <p className="font-semibold text-stone-900">{dest.name}</p>
                    <p className="text-xs text-stone-500">
                      From {dest.startingPrice} • {dest.idealDuration}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
