"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What types of travel experiences does Tirupati Travels offer?",
    answer:
      "Tirupati Travels curates spiritual and temple darshan tours, heritage city walks, adventure activities, boat and backwater cruises, culinary and street-food trails, wildlife safaris, photography walks, and wellness retreats across India.",
  },
  {
    question: "How can I book an experience or guided tour?",
    answer:
      "You can enquire or reserve an experience by calling +91 8726124680 or messaging us on WhatsApp with your destination, preferred date, number of travelers, and activity interests. Our team confirms availability, timings, and pricing promptly.",
  },
  {
    question: "Are private experiences available, or only group tours?",
    answer:
      "Both private and small-group formats are available. Small-group experiences keep groups intimate (typically up to 12 guests), while private experiences let families, couples, or corporate groups enjoy dedicated guides and flexible schedules.",
  },
  {
    question: "What is usually included in an experience booking?",
    answer:
      "Inclusions depend on the selected activity and are shared upfront before confirmation. Most experiences include a vetted local guide or instructor, planned sightseeing route, and optional doorstep pickup and drop by cab or Tempo Traveller.",
  },
  {
    question: "Can I combine an experience with cab service, Tempo Traveller, or hotel booking?",
    answer:
      "Yes. You can seamlessly bundle any local experience with airport pickups, outstation cabs, 12-to-24 seater Tempo Travellers, Force Urbania rentals, and verified hotel stays through Tirupati Travels.",
  },
  {
    question: "Are local guides and activity operators verified?",
    answer:
      "Yes. All experiences are operated with experienced, vetted local guides, drivers, and certified activity partners who prioritize guest safety, regional expertise, and authentic hospitality.",
  },
  {
    question: "Can experiences be customized for families with children or senior citizens?",
    answer:
      "Yes. We tailor walking pace, vehicle access, rest breaks, and activity difficulty for families traveling with kids or senior citizens, especially for temple tours, heritage sightseeing, and leisure boat rides.",
  },
  {
    question: "What is the cancellation or rescheduling policy for experiences?",
    answer:
      "Most standard curated experiences offer flexible cancellation or rescheduling up to 24 hours before the scheduled start time. Weather-dependent or special permit activities may carry specific partner terms shared at booking.",
  },
  {
    question: "Which destinations in India are best for curated travel experiences?",
    answer:
      "Top destinations include Varanasi, Ayodhya, and Prayagraj for spiritual and boat experiences; Jaipur and Udaipur for royal heritage; Goa and Kerala for beaches and backwaters; and Kashmir, Himachal, and Ladakh for mountain adventures.",
  },
  {
    question: "Do you arrange spiritual and temple visit experiences with local assistance?",
    answer:
      "Yes. We organize guided temple circuits, evening Ganga Aarti visits, ghat boat rides, and comfortable cab transfers across major pilgrimage hubs in India.",
  },
  {
    question: "How early should I book seasonal or adventure experiences?",
    answer:
      "During peak travel months, long weekends, and festival seasons, booking 1 to 2 weeks in advance is recommended to secure preferred time slots, guides, houseboats, or permits.",
  },
  {
    question: "How is experience pricing calculated and how do I get a custom quote?",
    answer:
      "Pricing depends on the activity type, group size, duration, private vs. shared format, and whether cab transfers or monument tickets are included. Contact us on WhatsApp or call +91 8726124680 for an instant transparent quote.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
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
    <section className="bg-slate-100 px-4 py-12 sm:px-6 lg:py-12" id="faq">
      {/* FAQ Schema for Google SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className=" mb-8 max-w-7xl ">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-gold">
            FAQs
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            Find answers to common questions about curated experiences, guided
            tours, temple visits, inclusions, cancellations, and cab or hotel
            combinations.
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
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-base font-semibold leading-6 text-stone-900 sm:text-lg">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-gold text-white"
                        : "bg-stone-100 text-stone-700"
                    }`}
                  >
                    <ChevronDown
                      size={19}
                      className={`transition-transform duration-300 ${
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