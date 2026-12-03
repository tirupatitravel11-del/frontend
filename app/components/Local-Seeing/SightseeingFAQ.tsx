"use client";

import FaqAccordion from "@/_components/FaqAccordion";

const faqs = [
  {
    question: "Can we change the route or add stops during the trip?",
    answer:
      "Yes. Our sightseeing tours are flexible—inform your driver if you wish to spend extra time at a temple or add a nearby attraction within your package hours and kilometers.",
  },
  {
    question: "Are entry tickets to monuments or temples included in the price?",
    answer:
      "No, cab fare covers vehicle, fuel, AC, and driver allowance. Monument tickets, boat rides, camera passes, and parking fees are paid directly at actuals.",
  },
  {
    question: "What happens if we exceed the hourly limit of our package?",
    answer:
      "Half-day and full-day packages have pre-agreed hour and kilometer limits. Any extra hour or extra kilometer beyond the package is charged transparently at the vehicle's standard rate.",
  },
  {
    question: "Do you provide drivers familiar with local temple timings and routes?",
    answer:
      "Yes. Our local drivers know regional temple darshan hours, ghat parking zones, and traffic patterns so your sightseeing runs smoothly.",
  },
  {
    question: "Is there a separate waiting charge while we visit temples or monuments?",
    answer:
      "Waiting within your booked sightseeing hours is included. Your driver waits at the nearest designated parking lot until you return.",
  },
  {
    question: "Can we book a cab for multiple consecutive days?",
    answer:
      "Yes, multi-day sightseeing and pilgrimage circuit packages are available with dedicated vehicle and chauffeur throughout your stay.",
  },
];

export default function SightseeingFAQ() {
  return (
    <FaqAccordion
      faqs={faqs}
      eyebrow="FAQ"
      heading="Sightseeing Questions"
      subtitle="Everything you need to know before exploring local temples, ghats, and landmarks."
      variant="stone"
    />
  );
}
