"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function LuxuryTaxiFaqs(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="luxury-tempo" {...props} />;
}
