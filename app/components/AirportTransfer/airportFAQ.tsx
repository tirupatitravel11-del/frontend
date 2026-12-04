"use client";

import FaqAccordion from "@/_components/FaqAccordion";
import { SITE_CONFIG } from "@/app/constants/siteConfig";

const faqs = [
  {
    question: "How do I book an airport taxi for pickup or drop?",
    answer: `You can book instantly by calling ${SITE_CONFIG.phoneDisplay} or sending a WhatsApp message. Our dispatch team shares driver details and cab registration in advance before pickup.`,
  },
  {
    question: "What is the starting fare for airport taxi service?",
    answer:
      "Airport taxi outstation rates start at ₹11/km for economy sedans, ₹12/km for Swift Dzire, ₹13/km for Honda Amaze, ₹14/km for Toyota Etios, ₹15/km for Maruti Ertiga SUV, ₹18/km for Innova Crysta, and ₹21–₹29/km for Tempo Travellers. Airport parking and tolls are billed at actuals.",
  },
  {
    question: "Do you provide 24x7 airport pickup and drop service?",
    answer:
      "Yes, we offer 24x7 airport taxi service for early-morning departures, late-night arrivals, and connecting intercity transfers every day of the year.",
  },
  {
    question: "Is flight tracking included for airport pickups?",
    answer:
      "Yes. Share your flight number while booking and our driver tracks arrival timing so pickup adjusts if your flight is delayed or early.",
  },
  {
    question: "Are your drivers professionally trained and verified?",
    answer:
      "Yes, all drivers hold valid commercial driving licences, highway experience, and background verification for safe airport and outstation transfers.",
  },
];

export default function AirportFAQ() {
  return (
    <FaqAccordion
      faqs={faqs}
      eyebrow="FAQ"
      heading="Airport Transfer Questions"
      subtitle="Everything you need to know about airport pickups, drops, and flight tracking."
      variant="stone"
    />
  );
}
