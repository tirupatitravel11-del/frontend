"use client";

import FaqAccordion from "@/_components/FaqAccordion";

const faqs = [
  {
    question: "What is included in the boat ride?",
    answer:
      "The boat ride generally includes the boat journey, comfortable seating, and a trained boatman. Life jackets are also provided for safety. Additional services may vary depending on the selected boat ride or location.",
  },
  {
    question: "Is the boat ride safe for families and children?",
    answer:
      "Yes. Boat rides are suitable for families, couples, and groups. Safety equipment such as life jackets is provided, and passengers are required to follow the safety instructions given by the boatman.",
  },
  {
    question: "Can I book a boat ride for couples?",
    answer:
      "Yes. Boat rides are a great option for couples looking for a peaceful and scenic experience. Depending on availability, private or suitable boat options may be available.",
  },
  {
    question: "Can I book a private boat?",
    answer:
      "Private boat options may be available depending on the destination and boat operator. Please contact our booking team to check availability and pricing for a private boat.",
  },
  {
    question: "How long does a boat ride usually last?",
    answer:
      "The duration depends on the selected boat ride and destination. Short sightseeing rides and longer experiences may be available. The exact duration will be communicated at the time of booking.",
  },
  {
    question: "Are life jackets provided during the boat ride?",
    answer:
      "Yes. Life jackets are provided for passengers as part of the safety arrangements. Passengers should wear them as instructed by the boatman or crew.",
  },
  {
    question: "Can I book a sunrise or sunset boat ride?",
    answer:
      "Yes. Sunrise and sunset boat rides may be available at selected destinations. These experiences are subject to operating hours, weather conditions, and availability.",
  },
  {
    question: "What happens if the weather is bad?",
    answer:
      "For safety reasons, boat rides may be delayed, rescheduled, or cancelled in case of unsuitable weather or unsafe water conditions. Our team will inform you about any changes whenever applicable.",
  },
  {
    question: "Can I cancel my boat ride booking?",
    answer:
      "Yes. Boat ride bookings can be cancelled according to the applicable cancellation policy. Cancellation charges may vary depending on the booking conditions and how close the cancellation is to the scheduled ride.",
  },
  {
    question: "Can I take photos during the boat ride?",
    answer:
      "Yes. You can take photos and enjoy the scenery during the boat ride, provided that you follow the safety instructions given by the boatman and crew.",
  },
];

export default function BoatFAQ() {
  return (
    <FaqAccordion
      faqs={faqs}
      eyebrow="Frequently Asked Questions"
      heading="Boat Ride FAQs"
      subtitle="Find answers to common questions about boat rides, safety, bookings, private boats, timings, and cancellations."
      variant="stone"
    />
  );
}