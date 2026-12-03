"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function TempoTravellerFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="tempo" {...props} />;
}
