"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function TaxiFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="taxi" {...props} />;
}
