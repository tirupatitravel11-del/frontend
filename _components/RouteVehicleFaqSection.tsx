import FaqAccordion from "@/_components/FaqAccordion";
import {
  buildVehicleRouteFaqs,
  getRouteFaqContext,
  type RouteFaqItem,
  type VehicleFaqKey,
} from "@/app/lib/route-faq-helper";

export interface RouteVehicleFaqProps {
  vehicleType?: VehicleFaqKey;
  from?: string;
  to?: string;
  city?: string;
  cityName?: string;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  faqs?: RouteFaqItem[];
  items?: RouteFaqItem[];
  variant?: "light" | "stone" | "dark";
  showContactCta?: boolean;
}

const DEFAULT_LABELS: Record<VehicleFaqKey, { eyebrow: string; titleSuffix: string }> = {
  taxi: { eyebrow: "Taxi FAQs", titleSuffix: "Taxi Booking Questions" },
  dzire: { eyebrow: "Swift Dzire FAQs", titleSuffix: "Swift Dzire Taxi Questions" },
  amaze: { eyebrow: "Honda Amaze FAQs", titleSuffix: "Honda Amaze Taxi Questions" },
  etios: { eyebrow: "Toyota Etios FAQs", titleSuffix: "Toyota Etios Taxi Questions" },
  sedan: { eyebrow: "Sedan FAQs", titleSuffix: "Sedan Cab Questions" },
  ertiga: { eyebrow: "Ertiga SUV FAQs", titleSuffix: "Maruti Ertiga Taxi Questions" },
  suv: { eyebrow: "SUV Cab FAQs", titleSuffix: "SUV Taxi Questions" },
  innova: { eyebrow: "Innova Crysta FAQs", titleSuffix: "Innova Crysta Taxi Questions" },
  tempo: { eyebrow: "Tempo Traveller FAQs", titleSuffix: "Tempo Traveller Questions" },
  "12-tempo": { eyebrow: "12 Seater Tempo FAQs", titleSuffix: "12 Seater Tempo Traveller Questions" },
  "16-tempo": { eyebrow: "16 Seater Tempo FAQs", titleSuffix: "16 Seater Tempo Traveller Questions" },
  "20-tempo": { eyebrow: "20 Seater Tempo FAQs", titleSuffix: "20 Seater Tempo Traveller Questions" },
  "24-tempo": { eyebrow: "24 Seater Tempo FAQs", titleSuffix: "24 Seater Tempo Traveller Questions" },
  "luxury-tempo": { eyebrow: "Luxury Tempo FAQs", titleSuffix: "Luxury Tempo Traveller Questions" },
  urbania: { eyebrow: "Force Urbania FAQs", titleSuffix: "Force Urbania Rental Questions" },
};

export default function RouteVehicleFaqSection({
  vehicleType = "taxi",
  from,
  to,
  city,
  cityName,
  title,
  subtitle,
  eyebrow,
  faqs,
  items,
  variant = "stone",
  showContactCta = true,
}: RouteVehicleFaqProps) {
  const effectiveCity = city || cityName;
  const ctx = getRouteFaqContext(from, to, effectiveCity);
  const labelMeta = DEFAULT_LABELS[vehicleType];
  const resolvedFaqs =
    faqs ||
    items ||
    buildVehicleRouteFaqs(vehicleType, { from, to, city: effectiveCity });

  const heading =
    title ||
    (ctx.fromCap && ctx.toCap
      ? `${ctx.fromCap} to ${ctx.toCap} ${labelMeta.titleSuffix}`
      : effectiveCity
        ? `${ctx.cityCap} ${labelMeta.titleSuffix}`
        : labelMeta.titleSuffix);

  const sub =
    subtitle ||
    (ctx.fromCap && ctx.toCap
      ? `Verified distance (${ctx.distanceKm} km), highway route (${ctx.highway}), transparent fares, and pickup details for ${ctx.fromCap} to ${ctx.toCap}.`
      : "Answers to common questions on fares, capacities, tolls, pickup timings, and GST invoicing.");

  return (
    <FaqAccordion
      faqs={resolvedFaqs}
      eyebrow={eyebrow || labelMeta.eyebrow}
      heading={heading}
      subtitle={sub}
      variant={variant}
      showContactCta={showContactCta}
    />
  );
}
