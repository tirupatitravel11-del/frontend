import Link from "next/link";
import {
  findRouteByCities,
  getStartingFareForRoute,
} from "@/app/lib/api/route-data/route-generator";

export interface CityRouteItem {
  slug: string;
  fromCity: string;
  toCity: string;
  distance: number;
  duration: string;
}

interface CityRoutesGridProps {
  cityName: string;
  citySlug: string;
  title: string;
  subtitle: string;
  routes: CityRouteItem[];
}

export default function CityRoutesGrid({
  citySlug,
  title,
  subtitle,
  routes,
}: CityRoutesGridProps) {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          {title}
        </h2>
        <p className="text-center text-gray-500 mb-8">{subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {routes.map((route) => {
            const canonical =
              findRouteByCities(route.fromCity, route.toCity) ||
              findRouteByCities(route.toCity, route.fromCity);
            const distance = canonical?.distance ?? route.distance;
            const duration = canonical?.duration ?? route.duration;
            const startingFare = getStartingFareForRoute(distance);
            const hrefSlug = canonical?.slug
              ? `${canonical.slug}-taxi`
              : `${route.slug}-to-${citySlug}-taxi`;

            return (
              <Link
                key={route.slug}
                href={`/route/${hrefSlug}`}
                className="block bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md hover:border-orange-400 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">
                    {route.fromCity}
                  </span>
                  <span className="text-orange-500 text-xl">→</span>
                  <span className="font-semibold text-orange-600">
                    {route.toCity}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{distance} km</span>
                  <span>{duration}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-500">One-way starts</span>
                  <span className="font-bold text-gray-900">
                    ₹{startingFare.toLocaleString("en-IN")}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
