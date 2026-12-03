"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function EtiosFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="etios" {...props} />;
}
