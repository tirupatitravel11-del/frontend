"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function TaxiServiceFAQ(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="taxi" {...props} />;
}
