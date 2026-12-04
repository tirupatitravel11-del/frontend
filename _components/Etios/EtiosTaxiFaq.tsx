"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function EtiosTaxiFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="etios" {...props} />;
}
