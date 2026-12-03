"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import type { RouteFaqItem } from "@/app/lib/route-faq-helper";
import { SITE_CONFIG } from "@/app/constants/siteConfig";

interface FaqAccordionProps {
  faqs: RouteFaqItem[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  variant?: "light" | "stone" | "dark";
  showContactCta?: boolean;
  emitSchema?: boolean;
  id?: string;
}

export default function FaqAccordion({
  faqs,
  eyebrow = "Frequently Asked Questions",
  heading = "Got Questions? We Have Answers.",
  subtitle = "Everything travellers ask before booking with us.",
  variant = "stone",
  showContactCta = false,
  emitSchema = true,
  id = "faq",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const phoneHref = SITE_CONFIG.phoneHref;

  const isDark = variant === "dark";
  const sectionBg = isDark
    ? "bg-stone-900 border-b border-stone-800"
    : variant === "light"
      ? "bg-white border-b border-slate-200"
      : "bg-stone-50 border-b border-slate-200";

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
    <section id={id} className={`py-12 sm:py-16 ${sectionBg}`}>
      {emitSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold sm:text-sm">
            {eyebrow}
          </p>
          <h2
            className={`text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {heading}
          </h2>
          {subtitle && (
            <p
              className={`mt-3 text-sm leading-6 sm:text-base sm:leading-7 ${
                isDark ? "text-stone-300" : "text-slate-600"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isDark
                    ? isOpen
                      ? "border-gold/60 bg-stone-800/90"
                      : "border-stone-700 bg-stone-800/50"
                    : isOpen
                      ? "border-gold/50 bg-white shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span
                    className={`text-sm font-semibold sm:text-base ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-gold transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Always rendered in SSR DOM; visually collapsed via CSS grid-rows */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`border-t px-5 py-4 text-sm leading-6 sm:px-6 ${
                        isDark
                          ? "border-stone-700 text-stone-300"
                          : "border-slate-100 text-slate-600"
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {showContactCta && (
          <div className="mt-8 text-center">
            <p
              className={`text-sm ${
                isDark ? "text-stone-300" : "text-slate-600"
              }`}
            >
              Need custom route details or instant booking help? Call{" "}
              <a
                href={phoneHref}
                className="inline-flex items-center gap-1 font-bold text-gold hover:underline"
              >
                <Phone size={14} />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
