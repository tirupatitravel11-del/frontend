"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function UrbaniaRouteFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="urbania" {...props} />;
}
