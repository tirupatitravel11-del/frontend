"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function TwentySeaterFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="20-tempo" {...props} />;
}
