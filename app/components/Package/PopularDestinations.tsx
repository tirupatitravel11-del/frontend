"use client";

import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";

import { destinationDetails } from "@/app/constants/packageDestinations";

export default function PopularDestinations() {
  return (
    <section className="bg-stone-50 py-12 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center">
          <span className="rounded-full bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
            Explore India
          </span>

          <h2 className="mt-3 text-3xl font-bold text-stone-900 md:text-5xl">
            Popular Cities &amp; Destinations
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-stone-600">
            Click any destination below to view curated tour packages,
            itineraries, starting prices, and best travel seasons.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinationDetails.map((destination) => (
            <Link
              key={destination.id}
              href={`/packages/${destination.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-stone-50 shadow-sm transition-all duration-300 group-hover:border-gold group-hover:bg-gold/10">
                      <MapPin
                        size={22}
                        className="text-stone-600 transition-all duration-300 group-hover:scale-110 group-hover:text-gold"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-900 transition-colors group-hover:text-gold">
                        {destination.name}
                      </h3>
                      <p className="text-xs font-medium text-stone-500">
                        {destination.tripType}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
                    {destination.packageCount}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-stone-600">
                  {destination.description}
                </p>

                {/* Related Details: Duration, Best Season, Highlights */}
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-stone-600">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1 font-medium">
                    <Clock className="h-3.5 w-3.5 text-gold" />
                    {destination.idealDuration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1 font-medium">
                    <CalendarDays className="h-3.5 w-3.5 text-gold" />
                    Best: {destination.bestTime}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {destination.highlights.slice(0, 3).map((spot) => (
                    <span
                      key={spot}
                      className="rounded-full border border-stone-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-stone-600"
                    >
                      {spot}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="text-xs font-medium text-stone-500">
                  From{" "}
                  <strong className="text-sm font-bold text-stone-900">
                    {destination.startingPrice}
                  </strong>
                </span>
                <span className="text-sm font-semibold text-gold transition-transform group-hover:translate-x-0.5">
                  Explore Packages →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
