export interface RouteFaqItem {
  question: string;
  answer: string;
}

interface ExtraRouteFaqOptions {
  serviceLabel: string;
  from?: string;
  to?: string;
  city?: string;
}

function capitalizeWords(value?: string): string {
  if (!value) return "";
  return value
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/**
 * Generates shared, route-aware FAQs so every route FAQ component
 * reliably provides at least 10 high-intent questions for users and Google FAQPage schema.
 */
export function getExtraRouteFaqs({
  serviceLabel,
  from,
  to,
  city,
}: ExtraRouteFaqOptions): RouteFaqItem[] {
  const fromCap = capitalizeWords(from);
  const toCap = capitalizeWords(to);
  const cityCap = capitalizeWords(city);
  const routePhrase =
    fromCap && toCap
      ? `from ${fromCap} to ${toCap}`
      : cityCap
        ? `in ${cityCap}`
        : "on your route";
  const routeTitle =
    fromCap && toCap ? `${fromCap} to ${toCap}` : cityCap || "your city";

  return [
    {
      question: `Can I book a one-way or round-trip ${serviceLabel} ${routePhrase}?`,
      answer: `Yes. Tirupati Travels offers both one-way drop and round-trip ${serviceLabel} options ${routePhrase}. For one-way trips you pay only for your drop journey, while round-trip packages cover return travel and multi-day wait times.`,
    },
    {
      question: `Is doorstep pickup and airport or railway station transfer available ${routePhrase}?`,
      answer: `Yes. We provide doorstep pickup from homes, hotels, offices, airports, and railway stations ${routePhrase}. Your driver coordinates pickup timing in advance so your ${serviceLabel} arrives on schedule.`,
    },
    {
      question: `Are drivers and vehicles verified for ${routeTitle} ${serviceLabel} trips?`,
      answer: `Every ${serviceLabel} deployed by Tirupati Travels is GPS-tracked, regularly sanitized, and air-conditioned, driven by a background-verified, licensed highway chauffeur experienced on the ${routeTitle} corridor.`,
    },
    {
      question: `What is the cancellation or rescheduling policy for a ${routeTitle} ${serviceLabel}?`,
      answer: `You can reschedule or cancel your ${serviceLabel} booking by calling +91 8726124680 or messaging us on WhatsApp. Free cancellation is available within the standard advance notice window communicated at booking.`,
    },
    {
      question: `Will I receive a GST invoice and upfront fare breakdown for ${routeTitle} travel?`,
      answer: `Yes. You receive a clear upfront fare breakdown covering base fare, driver allowance, and applicable tolls before pickup. GST invoices are provided on request for corporate and business travelers.`,
    },
    {
      question: `Are there any hidden surge fees or night charges on ${routeTitle} ${serviceLabel} bookings?`,
      answer: `No hidden surge fees are charged. Standard night driving allowance (typically for pickups or travel between 10:00 PM and 6:00 AM) and Fastag tolls at actuals are disclosed upfront before trip confirmation.`,
    },
  ];
}

export function mergeRouteFaqs(
  primaryFaqs: RouteFaqItem[],
  extraFaqs: RouteFaqItem[],
  minCount = 10,
): RouteFaqItem[] {
  const seen = new Set(
    primaryFaqs.map((item) => item.question.trim().toLowerCase()),
  );
  const result = [...primaryFaqs];

  for (const faq of extraFaqs) {
    if (result.length >= minCount) break;
    const key = faq.question.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(faq);
    }
  }

  return result;
}
