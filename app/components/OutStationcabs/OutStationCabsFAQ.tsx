"use client";

import FaqAccordion from "@/_components/FaqAccordion";

const faqs = [
  {
    question: "How is the fare calculated for outstation trips?",
    answer:
      "Outstation fares are calculated using verified road distance and the vehicle's per-km rate (Sedan ₹11–14/km, Ertiga ₹15/km, Innova Crysta ₹18/km, Tempo Traveller ₹21–29/km). Fuel, AC, and driver allowance are included; Fastag tolls, state taxes, and parking are billed at actuals.",
  },
  {
    question: "Do I have to pay for the driver's return journey on a one-way trip?",
    answer:
      "No. On one-way drop bookings you pay only the one-way package fare from pickup city to destination city without return empty-run charges.",
  },
  {
    question: "What is the policy for driver accommodation on multi-day trips?",
    answer:
      "For multi-day outstation trips, driver night allowance or accommodation terms are specified clearly in your upfront trip quote before dispatch.",
  },
  {
    question: "What happens if we exceed the daily kilometer limit on round trips?",
    answer:
      "Round-trip packages include a standard daily km limit (typically 250–300 km/day). Extra kilometers are billed transparently at your booked vehicle's per-km rate.",
  },
  {
    question: "Can we add extra stops or modify our itinerary mid-trip?",
    answer:
      "Yes. Inform your driver or our 24/7 dispatch desk—any extra detour distance and additional toll/parking fees are adjusted transparently.",
  },
  {
    question: "What is your cancellation and refund policy?",
    answer:
      "We offer free cancellation up to 6 hours before pickup. Please call or message on WhatsApp to reschedule or cancel your ride.",
  },
  {
    question: "What payment methods do you accept for outstation trips?",
    answer:
      "We accept UPI, net banking, credit/debit cards, and cash. GST invoices are issued on request for corporate and family bookings.",
  },
  {
    question: "Is there a night charge for late-night pickups or drops?",
    answer:
      "Where driving occurs between 10:00 PM and 6:00 AM, any applicable night driving allowance is shared upfront before booking confirmation.",
  },
];

export default function OutstationFAQ() {
  return (
    <FaqAccordion
      faqs={faqs}
      eyebrow="FAQ"
      heading="Outstation Travel Questions"
      subtitle="Clear, transparent answers about per-km pricing, one-way drops, tolls, and cancellation policies."
      variant="stone"
    />
  );
}
