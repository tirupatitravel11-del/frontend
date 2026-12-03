"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What types of holiday and tour packages do you offer?",
    answer:
      "Tirupati Travels offers customizable holiday packages for family vacations, honeymoon trips, group tours, corporate offsites, cultural sightseeing, adventure holidays, and spiritual pilgrimage journeys across India.",
  },
  {
    question: "Which destinations can I visit with your India tour packages?",
    answer:
      "You can explore top destinations across India including Kashmir, Ladakh, Himachal Pradesh, Uttarakhand, Rajasthan, Goa, Kerala, Sikkim, North East India, Tamil Nadu, Gujarat, Odisha, Madhya Pradesh, and Punjab.",
  },
  {
    question: "Can I customize a holiday package itinerary, hotel category, and duration?",
    answer:
      "Yes. Every package can be tailored to your preferred travel dates, trip duration, hotel category (3-star, 4-star, 5-star, or heritage stays), meal plans, and sightseeing priorities.",
  },
  {
    question: "What is generally included and excluded in a tour package?",
    answer:
      "Packages typically include hotel accommodation, daily breakfast (and dinner where specified), private cab transfers, local sightseeing, fuel, tolls, and driver allowance. Airfare/train tickets, monument entry fees, and personal expenses are usually excluded unless added on request.",
  },
  {
    question: "Do your tour packages include private cab transfers and sightseeing?",
    answer:
      "Yes. Most packages include a dedicated AC vehicle with an experienced local or hill driver for airport/railway pickups, intercity transfers, and daily sightseeing as per your itinerary.",
  },
  {
    question: "Can I book a tour package for a large family, friends, or corporate group?",
    answer:
      "Yes. We arrange group packages with coordinated hotel room blocks and spacious group vehicles. Share your total passenger count and departure city for a customized group quote.",
  },
  {
    question: "What vehicle options are available along with tour packages?",
    answer:
      "Depending on your group size and terrain, you can choose Sedans (Dzire/Etios), SUVs (Ertiga/Innova Crysta), 12-to-24 seater Tempo Travellers, or luxury Force Urbania vans.",
  },
  {
    question: "Do you offer honeymoon and couple-special tour packages?",
    answer:
      "Yes. We curate romantic packages for Kashmir, Kerala backwaters, Goa beaches, Shimla-Manali, and Udaipur featuring scenic stays, private sightseeing cabs, and optional candlelit or houseboat experiences.",
  },
  {
    question: "Do you provide spiritual and pilgrimage tour packages?",
    answer:
      "Yes. We offer thoughtfully paced pilgrimage packages covering Varanasi, Ayodhya, Prayagraj, Char Dham, Tirupati, and temple circuits with convenient near-temple stays and senior-friendly transport.",
  },
  {
    question: "How early should I book my holiday package for peak travel seasons?",
    answer:
      "For peak seasons such as summer vacations (April–June), winter snow months, long weekends, and festival holidays, booking 3 to 6 weeks in advance helps secure better hotel availability and rates.",
  },
  {
    question: "What is the booking, modification, and cancellation process for tour packages?",
    answer:
      "Once your itinerary and quote are finalized, you confirm with a booking advance and receive written itinerary details. Date modifications and cancellations follow the hotel and transport partner terms shared clearly before confirmation.",
  },
  {
    question: "How can I enquire or get an instant quote for a tour package?",
    answer:
      "You can contact Tirupati Travels on WhatsApp or call +91 8726124680 with your destination, preferred dates, pickup city, and traveler count to receive a personalized tour itinerary and quote.",
  },
];

export default function PackageFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="bg-stone-50 px-4 py-12 sm:px-6 lg:py-12" id="faq">
      {/* FAQ Schema Markup for Google SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-7xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-gold">
            Holiday Packages FAQ
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            Find answers to common questions about our holiday packages,
            destinations, bookings, and travel arrangements.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-gold/40 bg-gold/[0.03] shadow-sm"
                    : "border-stone-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-base font-semibold leading-6 text-stone-900 sm:text-lg">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                      isOpen
                        ? "bg-gold text-white"
                        : "bg-stone-100 text-stone-600"
                    }`}
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-7 text-stone-600 sm:px-6 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}