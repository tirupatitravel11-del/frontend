"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function SuvFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="suv" {...props} />;
}
