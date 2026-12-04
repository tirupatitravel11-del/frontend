"use client";

import RouteVehicleFaqSection, {
  type RouteVehicleFaqProps,
} from "@/_components/RouteVehicleFaqSection";

export default function CabFAQ(props: RouteVehicleFaqProps) {
  return (
    <RouteVehicleFaqSection
      vehicleType="taxi"
      eyebrow="Frequently Asked Questions"
      title="Cab Booking FAQs"
      {...props}
    />
  );
}
