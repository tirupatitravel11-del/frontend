"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function AmazeFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="amaze" {...props} />;
}
