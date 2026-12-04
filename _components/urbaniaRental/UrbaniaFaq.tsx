"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function UrbaniaFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="urbania" {...props} />;
}
