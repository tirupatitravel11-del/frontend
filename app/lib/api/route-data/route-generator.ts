// import { ROUTES, Route } from "./routes";
// import { VEHICLES, Vehicle } from "./vehicles";

// export function calculateFare(
//   distance: number,
//   roundTrip = false,
// ) {
//   const totalKm = roundTrip
//     ? distance * 2
//     : distance;

//   return Math.round(
//     (totalKm * 1.5 * 10) + 500,
//   );
// }

// export function findVehicleFromSlug(
//   pageSlug: string,
// ): Vehicle | null {
//   const sortedVehicles = [...VEHICLES].sort(
//     (a, b) => b.slug.length - a.slug.length,
//   );

//   const vehicle = sortedVehicles.find((vehicle) =>
//     pageSlug.endsWith(`-${vehicle.slug}-taxi`),
//   );

//   return vehicle || null;
// }
// export function findRouteFromSlug(
//   pageSlug: string,
//   vehicle: Vehicle,
// ): Route | null {
//   const routeSlug = pageSlug.replace(
//     `-${vehicle.slug}-taxi`,
//     "",
//   );

//   return (
//     ROUTES.find(
//       (route) => route.slug === routeSlug,
//     ) || null
//   );
// }
// export function generatePopularRoutes(
//   fromCity: string,
//   currentRouteSlug: string,
// ) {
//   return ROUTES
//     .filter(
//       (route) =>
//         route.fromCity === fromCity &&
//         route.slug !== currentRouteSlug,
//     )
//     .slice(0, 10)
//     .map((route, index) => ({
//       id: index + 1,

//       from: route.fromCity,

//       to: route.toCity,

//       distance: `${route.distance} km`,

//       duration: route.duration,

//       image: `/popular_cab_route${index + 1}.jpg`,

//       popular: true,

//       slug: route.slug,
//     }));
// }

import { ROUTES, Route } from "./-helper";
import { VEHICLES, Vehicle } from "./vehicles";

// ========================================
// GENERIC PAGE TYPES
// ========================================

export type GenericPageType =
  | "taxi"
  | "taxi-fare"
  | "one-way-taxi"
  | "suv-taxi"
  | "taxi-contact-number"
  | "distance-travel-time";

export const GENERIC_PAGE_TYPES = [
  {
    pageType: "taxi" as GenericPageType,
    suffix: "-taxi",
  },
  {
    pageType: "taxi-fare" as GenericPageType,
    suffix: "-taxi-fare",
  },
  {
    pageType: "one-way-taxi" as GenericPageType,
    suffix: "-one-way-taxi",
  },
  {
    pageType: "suv-taxi" as GenericPageType,
    suffix: "-suv-taxi",
  },
  {
    pageType: "taxi-contact-number" as GenericPageType,
    suffix: "-taxi-contact-number",
  },
  {
    pageType: "distance-travel-time" as GenericPageType,
    suffix: "-distance-travel-time",
  },
];

// ========================================
// FARE
// ========================================

// export function calculateFare(
//   distance: number,
//   roundTrip = false,
// ) {
//   const totalKm = roundTrip
//     ? distance * 2
//     : distance;

//   return Math.round(
//     totalKm * 1.5 * 10 + 500,
//   );
// }

// export function calculateFare(
//   distance: number,
//   roundTrip = false,
//   perKm = 15,
// ) {
//   console.log(distance,roundTrip,parKm);

//   const totalKm = roundTrip
//     ? distance * 2
//     : distance;

//   return Math.round(
//     totalKm * perKm + 500
//   );
// }
export function calculateFare(distance: number, perKm: number) {
  const safeDistance = Math.max(10, Number(distance) || 0);
  const tierOffset = Math.max(0, perKm - 11);
  const oneWayFare = Math.max(
    1099 + tierOffset * 80,
    Math.round(safeDistance * perKm * 1.35 + 400),
  );
  const roundTripFare = Math.max(
    1799 + tierOffset * 120,
    Math.round(safeDistance * 2 * perKm + 500),
  );

  return {
    oneWayFare,
    roundTripFare,
  };
}

export function findRouteByCities(fromCity?: string, toCity?: string): Route | null {
  if (!fromCity || !toCity) return null;
  const fromNorm = fromCity.trim().toLowerCase();
  const toNorm = toCity.trim().toLowerCase();
  return (
    ROUTES.find(
      (r) =>
        r.fromCity.toLowerCase() === fromNorm &&
        r.toCity.toLowerCase() === toNorm,
    ) || null
  );
}

export function getStartingFareForRoute(distance: number): number {
  return Math.min(
    ...VEHICLES.map((vehicle) => calculateFare(distance, vehicle.perKm).oneWayFare),
  );
}
// ========================================
// VEHICLE
// ========================================

export function findVehicleFromSlug(pageSlug: string): Vehicle | null {
  const normalizedSlug = pageSlug.toLowerCase().replace(/^\/|\/$/g, "");

  const sortedVehicles = [...VEHICLES].sort(
    (a, b) => b.slug.length - a.slug.length,
  );

  for (const vehicle of sortedVehicles) {
    const suffixes = [
      `-${vehicle.slug}-taxi`,
      `-${vehicle.slug}`,
      `-${vehicle.pageType}`,
    ];

    for (const suffix of suffixes) {
      if (normalizedSlug.endsWith(suffix)) {
        return vehicle;
      }
    }
  }

  return null;
}

// ========================================
// ROUTE
// ========================================

export function findRouteFromSlug(
  pageSlug: string,
  vehicle: Vehicle,
): Route | null {
  const normalizedSlug = pageSlug.toLowerCase().replace(/^\/|\/$/g, "");

  let routeSlug = normalizedSlug;

  const suffixes = [
    `-${vehicle.slug}-taxi`,
    `-${vehicle.slug}`,
    `-${vehicle.pageType}`,
  ];

  for (const suffix of suffixes) {
    if (routeSlug.endsWith(suffix)) {
      routeSlug = routeSlug.slice(0, -suffix.length);

      break;
    }
  }

  return ROUTES.find((route) => route.slug === routeSlug) || null;
}

// ========================================
// POPULAR ROUTES
// ========================================

export function generatePopularRoutes(
  fromCity: string,
  currentRouteSlug: string,
) {
  const normalizedFromCity = fromCity.trim().toLowerCase();

  return ROUTES.filter(
    (route) =>
      route.fromCity.toLowerCase() === normalizedFromCity &&
      route.slug !== currentRouteSlug,
  )
    .slice(0, 12)
    .map((route, index) => ({
      id: index + 1,
      from: route.fromCity,
      to: route.toCity,
      distance: `${route.distance} km`,
      duration: route.duration,
      fare: Math.min(
        ...VEHICLES.map(
          (vehicle) => calculateFare(route.distance, vehicle.perKm).oneWayFare,
        ),
      ),
      image: `/popular_cab_route${index + 1}.jpg`,
      popular: true,
      slug: route.slug,
    }));
}

export function findGenericRouteFromSlug(
  pageSlug: string,
  pageType: GenericPageType,
): Route | null {
  const normalizedSlug = pageSlug.toLowerCase().replace(/^\/|\/$/g, "");

  const pageConfig = GENERIC_PAGE_TYPES.find(
    (item) => item.pageType === pageType,
  );

  if (!pageConfig) {
    return null;
  }

  if (!normalizedSlug.endsWith(pageConfig.suffix)) {
    return null;
  }

  const routeSlug = normalizedSlug.slice(0, -pageConfig.suffix.length);

  return ROUTES.find((route) => route.slug === routeSlug) || null;
}
