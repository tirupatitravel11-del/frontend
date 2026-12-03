"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function DzireTaxiFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="dzire" {...props} />;
}
