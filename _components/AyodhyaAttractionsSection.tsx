import { Clock, Landmark, MapPin } from "lucide-react";
import { AYODHYA_ATTRACTIONS } from "@/app/lib/api/route-data/route-details-helper";

export default function AyodhyaAttractionsSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[3px] text-gold sm:text-sm">
            <Landmark className="h-4 w-4" />
            Ayodhya Dham Sightseeing Guide
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            Key Temples &amp; Sacred Attractions in Ayodhya
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Planning darshan in Ayodhya Dham? Your cab driver can cover these
            major temples and Saryu river ghats on a local sightseeing add-on or
            multi-stop itinerary.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AYODHYA_ATTRACTIONS.map((place) => (
            <article
              key={place.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-stone-50 p-5 shadow-sm transition-all duration-300 hover:border-gold/50 hover:bg-white hover:shadow-md"
            >
              <span className="inline-block w-fit rounded-full bg-gold/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-gold">
                {place.category}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {place.name}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                {place.description}
              </p>
              <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs text-slate-600">
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>{place.distanceFromRamMandir}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>{place.timings}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
