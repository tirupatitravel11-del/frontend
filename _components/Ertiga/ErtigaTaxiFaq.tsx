"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function ErtigaTaxiFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="ertiga" {...props} />;
}
