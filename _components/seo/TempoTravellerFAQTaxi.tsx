"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function TempoTravellerFAQTaxi(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="tempo" {...props} />;
}
