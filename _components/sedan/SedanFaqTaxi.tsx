"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function SedanFaqTaxi(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="sedan" {...props} />;
}
