"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function TaxiFAQ(props: RouteVehicleFaqProps) {
  return (
    <RouteVehicleFaqSection
      vehicleType="taxi"
      eyebrow="Frequently Asked Questions"
      title="Frequently Asked Questions About Taxi Booking"
      {...props}
    />
  );
}
