"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function SuvFaqTaxi(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="suv" {...props} />;
}
