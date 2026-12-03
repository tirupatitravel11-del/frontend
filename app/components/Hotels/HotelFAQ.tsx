"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What types of hotels can I book through Tirupati Travels?",
    answer:
      "You can choose from a wide range of verified properties including budget hotels, economy rooms, family-friendly hotels, pilgrimage stays near temples, corporate business hotels, boutique havelis, and luxury resorts across major Indian cities.",
  },
  {
    question: "How do I search and book a hotel online or via phone?",
    answer:
      "Enter your destination city, check-in and check-out dates, rooms, and guest count in the hotel search form to explore stays. You can also call +91 8726124680 or message us on WhatsApp for quick, assisted hotel reservations.",
  },
  {
    question: "Can I choose custom check-in and check-out dates or request early check-in?",
    answer:
      "Yes. You can select your preferred check-in and check-out dates while searching. Standard check-in is typically 12:00 PM to 2:00 PM and check-out is 11:00 AM, while early check-in or late check-out can be requested subject to property availability.",
  },
  {
    question: "Can I book multiple rooms for families or group tours?",
    answer:
      "Yes. You can select multiple rooms and specify the number of adults and children when searching, or request group hotel bookings with interconnected rooms and extra beds for family trips, weddings, and pilgrimage groups.",
  },
  {
    question: "What amenities are commonly available at your partner hotels?",
    answer:
      "Amenities vary by property category and typically include complimentary Wi-Fi, air conditioning, clean attached bathrooms, parking, breakfast or in-house dining, room service, power backup, and swimming pools or spas at select resorts.",
  },
  {
    question: "Are hotel prices inclusive of taxes and can I get a GST invoice?",
    answer:
      "Room tariffs, applicable GST/taxes, and meal-plan charges are shown clearly before booking confirmation so there are no hidden surprises. Business travelers can also request a GST invoice for eligible bookings.",
  },
  {
    question: "What is the cancellation and rescheduling policy for hotel bookings?",
    answer:
      "Cancellation and date-modification terms depend on the selected hotel, room category, and season. Many properties offer free cancellation up to 24 hours before check-in—please review the room's specific terms before confirming.",
  },
  {
    question: "What ID proof is required during hotel check-in in India?",
    answer:
      "All adult guests must present a valid government-issued photo ID with address proof at check-in, such as an Aadhaar Card, Passport, Driving License, or Voter ID. PAN cards are generally not accepted as standalone check-in proof.",
  },
  {
    question: "Are your hotels safe and suitable for couples and families?",
    answer:
      "Yes. We list verified properties with strict hygiene, safety, and hospitality standards, including family-friendly hotels and couple-friendly stays that accept valid local or outstation government IDs as per property policy.",
  },
  {
    question: "Can I book airport pickup or sightseeing cabs along with my hotel?",
    answer:
      "Yes. Tirupati Travels lets you combine your hotel stay with airport transfers, railway station pickups, local city taxis, or outstation cabs and Tempo Travellers for a seamless end-to-end trip.",
  },
  {
    question: "Do you offer discounts on extended stays or seasonal hotel bookings?",
    answer:
      "Yes. Guests can avail seasonal offers, weekend getaway deals, and extended-stay savings on select properties. Booking in advance is recommended during peak holidays, long weekends, and festival seasons.",
  },
  {
    question: "How can I get customer support before or during my hotel stay?",
    answer:
      "Our dedicated 24/7 travel support team is available by phone (+91 8726124680) and WhatsApp to assist with hotel availability, room preferences, check-in coordination, modifications, or cancellations.",
  },
];

export default function HotelFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    <section className="bg-slate-50 py-12 md:py-12 border-b border-slate-200">
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="">
          <p className="font-semibold uppercase tracking-[4px] text-gold">
            Frequently Asked Questions
          </p>

          <h2 className="mt-3 text-4xl font-bold text-stone-900 md:text-5xl">
            Hotel Booking FAQs
          </h2>

          <p className=" mt-5 max-w-7xl text-lg leading-8 text-stone-600">
            Find answers to common questions about hotel bookings, rooms,
            amenities, prices, cancellations, and your stay.
          </p>
        </div>

        {/* Accordion */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:border-gold"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-stone-900">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={22}
                    className={`shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-stone-100 px-6 pb-6 pt-4">
                    <p className="leading-7 text-stone-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
