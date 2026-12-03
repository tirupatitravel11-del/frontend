"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function SedanFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="sedan" {...props} />;
}
