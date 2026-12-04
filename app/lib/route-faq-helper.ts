import {
  calculateFare,
  findRouteByCities,
  getStartingFareForRoute,
} from "./api/route-data/route-generator";
import { getRouteDetails } from "./api/route-data/route-details-helper";
import { VEHICLES, type Vehicle } from "./api/route-data/vehicles";
import { SITE_CONFIG } from "../constants/siteConfig";

export interface RouteFaqItem {
  question: string;
  answer: string;
}

export interface RouteFaqContext {
  fromCap: string;
  toCap: string;
  cityCap: string;
  routePhrase: string;
  routeTitle: string;
  distanceKm: number;
  duration: string;
  highway: string;
  townsList: string;
  tollEstimate: string;
  sedanFare: { oneWayFare: number; roundTripFare: number };
  dzireFare: { oneWayFare: number; roundTripFare: number };
  amazeFare: { oneWayFare: number; roundTripFare: number };
  etiosFare: { oneWayFare: number; roundTripFare: number };
  ertigaFare: { oneWayFare: number; roundTripFare: number };
  innovaFare: { oneWayFare: number; roundTripFare: number };
  tempo12Fare: { oneWayFare: number; roundTripFare: number };
  tempo16Fare: { oneWayFare: number; roundTripFare: number };
  tempo20Fare: { oneWayFare: number; roundTripFare: number };
  tempo24Fare: { oneWayFare: number; roundTripFare: number };
  luxuryTempoFare: { oneWayFare: number; roundTripFare: number };
  urbaniaFare: { oneWayFare: number; roundTripFare: number };
  startingFare: number;
}

interface ExtraRouteFaqOptions {
  serviceLabel: string;
  from?: string;
  to?: string;
  city?: string;
}

export function capitalizeWords(value?: string): string {
  if (!value) return "";
  return value
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function fareForSlug(distanceKm: number, slug: string): {
  oneWayFare: number;
  roundTripFare: number;
  vehicle: Vehicle;
} {
  const vehicle = VEHICLES.find((v) => v.slug === slug) ?? VEHICLES[0];
  return {
    ...calculateFare(distanceKm, vehicle.perKm),
    vehicle,
  };
}

/**
 * Computes real route distance, driving duration, highway corridor, toll range,
 * and per-vehicle fares from the single source of truth (`ROUTES` + `VEHICLES`).
 */
export function getRouteFaqContext(
  from?: string,
  to?: string,
  city?: string,
): RouteFaqContext {
  const fromCap = capitalizeWords(from);
  const toCap = capitalizeWords(to);
  const cityCap = capitalizeWords(city);
  const routePhrase =
    fromCap && toCap
      ? `from ${fromCap} to ${toCap}`
      : cityCap
        ? `in ${cityCap}`
        : "on your route";
  const routeTitle =
    fromCap && toCap ? `${fromCap} to ${toCap}` : cityCap || "your route";

  const canonical =
    fromCap && toCap
      ? findRouteByCities(fromCap, toCap) || findRouteByCities(toCap, fromCap)
      : null;

  const distanceKm = canonical?.distance ?? 150;
  const duration = canonical?.duration ?? "3 - 4 hrs";
  const details = getRouteDetails(
    fromCap || cityCap || "Pickup City",
    toCap || cityCap || "Destination",
    distanceKm,
    duration,
  );

  return {
    fromCap,
    toCap,
    cityCap,
    routePhrase,
    routeTitle,
    distanceKm,
    duration,
    highway: details.highway,
    townsList: details.intermediateTowns.join(", "),
    tollEstimate: details.tollEstimate,
    sedanFare: fareForSlug(distanceKm, "sedan"),
    dzireFare: fareForSlug(distanceKm, "dzire"),
    amazeFare: fareForSlug(distanceKm, "amaze"),
    etiosFare: fareForSlug(distanceKm, "etios"),
    ertigaFare: fareForSlug(distanceKm, "ertiga"),
    innovaFare: fareForSlug(distanceKm, "innova-crysta"),
    tempo12Fare: fareForSlug(distanceKm, "12-seater-tempo-traveller"),
    tempo16Fare: fareForSlug(distanceKm, "16-seater-tempo-traveller"),
    tempo20Fare: fareForSlug(distanceKm, "20-seater-tempo-traveller"),
    tempo24Fare: fareForSlug(distanceKm, "24-seater-tempo-traveller"),
    luxuryTempoFare: fareForSlug(distanceKm, "luxury-tempo-traveller"),
    urbaniaFare: fareForSlug(distanceKm, "urbania"),
    startingFare: getStartingFareForRoute(distanceKm),
  };
}

/**
 * Generates shared, route-aware FAQs grounded in computed route distance,
 * travel duration, NH corridor, tolls, and exact single-source-of-truth fares.
 */
export function getExtraRouteFaqs({
  serviceLabel,
  from,
  to,
  city,
}: ExtraRouteFaqOptions): RouteFaqItem[] {
  const ctx = getRouteFaqContext(from, to, city);
  const {
    routePhrase,
    routeTitle,
    distanceKm,
    duration,
    highway,
    townsList,
    tollEstimate,
    startingFare,
  } = ctx;

  return [
    {
      question: `What is the distance, travel time, and highway route for ${serviceLabel} ${routePhrase}?`,
      answer: `The road distance ${routePhrase} is approximately ${distanceKm} km, taking around ${duration} via ${highway} (passing near ${townsList}). Travel time may vary slightly during peak city traffic.`,
    },
    {
      question: `What is the starting ${serviceLabel} fare ${routePhrase} and are tolls included?`,
      answer: `One-way cab fares ${routePhrase} start from ₹${startingFare.toLocaleString("en-IN")} (Sedan ₹11–14/km, SUV from ₹15/km, Innova Crysta ₹18/km, Tempo Traveller ₹21–29/km). Fuel and driver allowance are included; Fastag tolls (estimated ${tollEstimate}) and state border taxes are billed at actuals.`,
    },
    {
      question: `Can I book both one-way drop and round-trip ${serviceLabel} packages ${routePhrase}?`,
      answer: `Yes. ${SITE_CONFIG.brandName} offers one-way drops ${routePhrase} where you pay only for the ${distanceKm} km drop journey, as well as same-day and multi-day round-trip packages with flexible sightseeing halts.`,
    },
    {
      question: `Is doorstep pickup from homes, hotels, airports, and railway stations available ${routePhrase}?`,
      answer: `Yes. We provide punctual doorstep pickup and drop across residential localities, hotels, airports, and railway stations ${routePhrase}. Driver and vehicle registration details are shared via WhatsApp/SMS prior to pickup.`,
    },
    {
      question: `What is the cancellation and rescheduling policy for ${routeTitle} ${serviceLabel} bookings?`,
      answer: `You can reschedule or cancel your ${routeTitle} ${serviceLabel} booking up to 6 hours before pickup by calling ${SITE_CONFIG.phoneDisplay} or messaging us on WhatsApp with zero cancellation penalty.`,
    },
    {
      question: `Do you provide GST invoices and corporate billing for ${routeTitle} cab trips?`,
      answer: `Yes. ${SITE_CONFIG.brandName} provides a transparent itemized fare receipt upfront and GST invoices on request for corporate, official, and family travel bookings.`,
    },
  ];
}

export type VehicleFaqKey =
  | "taxi"
  | "dzire"
  | "amaze"
  | "etios"
  | "sedan"
  | "ertiga"
  | "suv"
  | "innova"
  | "tempo"
  | "12-tempo"
  | "16-tempo"
  | "20-tempo"
  | "24-tempo"
  | "luxury-tempo"
  | "urbania";

const VEHICLE_FAQ_SPEC: Record<
  VehicleFaqKey,
  { serviceLabel: string; vehicleSlug: string; highlightNote: string }
> = {
  taxi: {
    serviceLabel: "Taxi",
    vehicleSlug: "sedan",
    highlightNote: "AC Sedan, SUV, Innova Crysta & Tempo Traveller options",
  },
  dzire: {
    serviceLabel: "Swift Dzire Taxi",
    vehicleSlug: "dzire",
    highlightNote: "economical CNG/Petrol AC sedan comfort for up to 4 passengers",
  },
  amaze: {
    serviceLabel: "Honda Amaze Taxi",
    vehicleSlug: "amaze",
    highlightNote: "spacious 4-passenger cabin with generous luggage boot",
  },
  etios: {
    serviceLabel: "Toyota Etios Taxi",
    vehicleSlug: "etios",
    highlightNote: "4-passenger cabin with 595L luggage boot for 4 bags",
  },
  sedan: {
    serviceLabel: "Sedan Taxi",
    vehicleSlug: "sedan",
    highlightNote: "Dzire, Amaze & Etios AC sedans (4 seats, 3–4 bags)",
  },
  ertiga: {
    serviceLabel: "Maruti Ertiga SUV Taxi",
    vehicleSlug: "ertiga",
    highlightNote: "6-passenger 3-row MPV seating with dual AC",
  },
  suv: {
    serviceLabel: "SUV Taxi",
    vehicleSlug: "ertiga",
    highlightNote: "Ertiga (6 seats) and Innova Crysta (7 seats) highway SUVs",
  },
  innova: {
    serviceLabel: "Innova Crysta Taxi",
    vehicleSlug: "innova-crysta",
    highlightNote: "7-passenger captain/bench seating & luxury highway suspension",
  },
  tempo: {
    serviceLabel: "Tempo Traveller",
    vehicleSlug: "tempo-traveller",
    highlightNote: "12, 16, 20 & 24-seater AC group Tempo Travellers",
  },
  "12-tempo": {
    serviceLabel: "12 Seater Tempo Traveller",
    vehicleSlug: "12-seater-tempo-traveller",
    highlightNote: "12+1 pushback seats with 8-bag rear luggage carrier",
  },
  "16-tempo": {
    serviceLabel: "16 Seater Tempo Traveller",
    vehicleSlug: "16-seater-tempo-traveller",
    highlightNote: "16+1 pushback seats with 10-bag luggage storage",
  },
  "20-tempo": {
    serviceLabel: "20 Seater Tempo Traveller",
    vehicleSlug: "20-seater-tempo-traveller",
    highlightNote: "20+1 reclining seats for weddings, corporate & pilgrimage groups",
  },
  "24-tempo": {
    serviceLabel: "24 Seater Tempo Traveller",
    vehicleSlug: "24-seater-tempo-traveller",
    highlightNote: "24+1 spacious coach seating with 15-bag group luggage storage",
  },
  "luxury-tempo": {
    serviceLabel: "Luxury Tempo Traveller",
    vehicleSlug: "luxury-tempo-traveller",
    highlightNote: "Maharaja 1x1 reclining seats, LED lighting & individual AC vents",
  },
  urbania: {
    serviceLabel: "Force Urbania",
    vehicleSlug: "urbania",
    highlightNote: "monocoque luxury van with panoramic windows & individual AC vents",
  },
};

export function buildVehicleRouteFaqs(
  key: VehicleFaqKey,
  options: { from?: string; to?: string; city?: string },
): RouteFaqItem[] {
  const { from, to, city } = options;
  const spec = VEHICLE_FAQ_SPEC[key];
  const ctx = getRouteFaqContext(from, to, city);
  const { vehicle, oneWayFare, roundTripFare } = fareForSlug(
    ctx.distanceKm,
    spec.vehicleSlug,
  );
  const hasRoute = Boolean(ctx.fromCap && ctx.toCap);

  const primary: RouteFaqItem[] = [
    {
      question: `How much does a ${spec.serviceLabel} cost ${ctx.routePhrase}?`,
      answer: hasRoute
        ? `${spec.serviceLabel} fares ${ctx.routePhrase} (${ctx.distanceKm} km) start at ₹${oneWayFare.toLocaleString("en-IN")} one way and ₹${roundTripFare.toLocaleString("en-IN")} for a round trip, calculated at ₹${vehicle.perKm}/km. Fuel and driver allowance are included; Fastag tolls (${ctx.tollEstimate}) are billed at actuals.`
        : `${spec.serviceLabel} outstation rates start at ₹${vehicle.perKm}/km (one-way sample ~100 km from ₹${oneWayFare.toLocaleString("en-IN")}). Fuel, AC, and driver allowance are included; tolls and state taxes are billed at actuals.`,
    },
    {
      question: `What are the seating and luggage capacity limits for a ${spec.serviceLabel}?`,
      answer: `Our ${vehicle.name} accommodates up to ${vehicle.passengerCapacity} passengers (excluding driver) and ${vehicle.luggageCapacity} standard luggage bags, featuring ${spec.highlightNote}.`,
    },
    {
      question: `What is the road distance, highway route, and driving duration ${ctx.routePhrase}?`,
      answer: hasRoute
        ? `The distance ${ctx.routePhrase} is approx. ${ctx.distanceKm} km via ${ctx.highway} (near ${ctx.townsList}), taking around ${ctx.duration} under normal highway traffic.`
        : `${SITE_CONFIG.brandName} operates ${spec.serviceLabel} transfers across major UP and North India National Highways (NH-27, NH-19, NH-330, and Expressways) with experienced highway chauffeurs.`,
    },
    {
      question: `How do I book a ${spec.serviceLabel} ${ctx.routePhrase}?`,
      answer: `You can book a ${spec.serviceLabel} ${ctx.routePhrase} online or by calling ${SITE_CONFIG.phoneDisplay} or messaging us on WhatsApp. Share your pickup address, travel date, and trip type (one-way or round-trip) to receive instant fare confirmation and driver details.`,
    },
    {
      question: `Can I use a ${spec.serviceLabel} for airport transfers and multi-stop temple sightseeing ${ctx.routePhrase}?`,
      answer: `Yes. Our ${vehicle.name} is available for direct railway station and airport pickups as well as flexible temple darshan or sightseeing halts ${ctx.routePhrase}.`,
    },
  ];

  return mergeRouteFaqs(
    primary,
    getExtraRouteFaqs({ serviceLabel: spec.serviceLabel, from, to, city }),
    10,
  );
}

export function mergeRouteFaqs(
  primaryFaqs: RouteFaqItem[],
  extraFaqs: RouteFaqItem[],
  minCount = 10,
): RouteFaqItem[] {
  const seen = new Set(
    primaryFaqs.map((item) => item.question.trim().toLowerCase()),
  );
  const result = [...primaryFaqs];

  for (const faq of extraFaqs) {
    if (result.length >= minCount) break;
    const key = faq.question.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(faq);
    }
  }

  return result;
}
