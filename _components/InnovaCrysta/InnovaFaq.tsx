"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function InnovaFaq(props: RouteVehicleFaqProps) {
  return <RouteVehicleFaqSection vehicleType="innova" {...props} />;
}
