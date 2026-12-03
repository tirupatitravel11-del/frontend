import Link from "next/link";
import {
  BedDouble,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const stayCategories = [
  {
    icon: BedDouble,
    title: "Budget & Economy Hotels",
    tag: "Value Stays",
    description:
      "Clean, air-conditioned rooms with Wi-Fi and essential comforts near railway stations, bus stands, and city centers—ideal for solo travelers and short stays.",
    highlights: ["Clean Linen & AC Rooms", "24/7 Front Desk", "Prime Transit Access"],
  },
  {
    icon: Users,
    title: "Family & Pilgrimage Hotels",
    tag: "Group Friendly",
    description:
      "Spacious family suites, interconnected rooms, and peaceful accommodations located close to major temples, ghats, and sightseeing landmarks across India.",
    highlights: ["Extra Bedding Options", "Vegetarian Dining Nearby", "Safe Neighborhoods"],
  },
  {
    icon: Sparkles,
    title: "Luxury Resorts & Heritage Stays",
    tag: "Premium Comfort",
    description:
      "Handpicked 4-star and 5-star resorts, boutique havelis, and beachfront properties featuring swimming pools, spa facilities, and multi-cuisine restaurants.",
    highlights: ["Pool & Wellness Access", "Complimentary Breakfast", "Scenic Views"],
  },
  {
    icon: BriefcaseBusiness,
    title: "Business & Airport Transit Hotels",
    tag: "Corporate Ready",
    description:
      "Well-connected properties near major airports and IT/business hubs with high-speed Wi-Fi, work desks, conference rooms, and GST invoice billing.",
    highlights: ["GST Invoice Support", "High-Speed Wi-Fi", "Airport Cab Combos"],
  },
];

const stayComparison = [
  {
    category: "Budget & Economy",
    idealFor: "Solo Travelers & Short Trips",
    inclusions: "AC Room, Free Wi-Fi, Housekeeping",
    checkIn: "12:00 PM / 11:00 AM",
  },
  {
    category: "Deluxe & Family Stays",
    idealFor: "Families & Pilgrimage Groups",
    inclusions: "Spacious Room, Breakfast Option, Parking",
    checkIn: "12:00 PM / 11:00 AM",
  },
  {
    category: "Business Hotels",
    idealFor: "Corporate & Transit Travelers",
    inclusions: "Work Desk, Fast Wi-Fi, GST Billing",
    checkIn: "Flexible (Subject to Availability)",
  },
  {
    category: "Resorts & Heritage",
    idealFor: "Honeymooners & Leisure Vacations",
    inclusions: "Pool, Dining, Concierge, Scenic Grounds",
    checkIn: "02:00 PM / 11:00 AM",
  },
];

const popularCityLinks = [
  { name: "Hotels in Delhi", href: "/hotel/delhi" },
  { name: "Hotels in Mumbai", href: "/hotel/mumbai" },
  { name: "Hotels in Jaipur", href: "/hotel/jaipur" },
  { name: "Hotels in Goa", href: "/hotel/goa" },
  { name: "Hotels in Bangalore", href: "/hotel/bangalore" },
  { name: "Hotels in Lucknow", href: "/hotel/lucknow" },
  { name: "Hotels in Hyderabad", href: "/hotel/hyderabad" },
  { name: "Hotels in Chennai", href: "/hotel/chennai" },
];

const guestGuidelines = [
  {
    icon: ShieldCheck,
    title: "Mandatory Photo ID at Check-In",
    description:
      "All guests must carry a valid government-issued photo ID (Aadhaar Card, Passport, Driving License, or Voter ID). PAN cards are generally not accepted as address proof.",
  },
  {
    icon: Clock,
    title: "Check-In, Check-Out & Early Arrival",
    description:
      "Standard hotel check-in starts between 12:00 PM and 2:00 PM with check-out around 11:00 AM. Early check-in or late check-out can be requested in advance based on room availability.",
  },
  {
    icon: FileText,
    title: "Transparent Pricing & GST Invoices",
    description:
      "Applicable room taxes and meal plan charges are shared clearly before booking confirmation. Business travelers can request GST invoices for eligible corporate stays.",
  },
  {
    icon: Building2,
    title: "Hotel + Cab Combo Assistance",
    description:
      "Pair your hotel reservation with airport pickups, local sightseeing taxis, or outstation Tempo Travellers from Tirupati Travels for one coordinated itinerary.",
  },
];

export default function HotelMoreDetails() {
  const hotelServiceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://tirupatitravel.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hotels",
            item: "https://tirupatitravel.in/hotel",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Hotel Booking Service Across India",
        description:
          "Book verified budget, family, business, and luxury hotels across India with transparent rates, flexible stay options, and 24/7 booking support from Tirupati Travels.",
        url: "https://tirupatitravel.in/hotel",
        serviceType: "Hotel Reservation & Hospitality Assistance",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        provider: {
          "@type": "TravelAgency",
          name: "Tirupati Travels",
          url: "https://tirupatitravel.in",
          telephone: "+918726124680",
        },
      },
    ],
  };

  return (
    <section
      id="hotel-more-details"
      className="border-b border-slate-200 bg-white py-12 md:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hotelServiceSchema),
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-gold">
            More Hotel Details
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Complete Guide to Booking Hotels Across India
          </h2>
          <p className="mt-5 text-base leading-7 text-stone-600 sm:text-lg">
            Whether you are planning a family pilgrimage, a corporate work trip,
            a weekend beach escape, or a multi-city India tour, Tirupati Travels
            helps you find verified hotels with clear pricing, convenient
            locations, and end-to-end travel support.
          </p>
        </div>

        {/* Stay Categories Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {stayCategories.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-stone-200 bg-slate-50/70 p-7 transition-all duration-300 hover:border-gold/50 hover:bg-white hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {item.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 bg-slate-50 px-6 py-5">
            <h3 className="text-xl font-bold text-stone-900">
              Hotel Stay Options at a Glance
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Compare room categories, standard inclusions, and typical check-in
              schedules before reserving your stay.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">
                Comparison of hotel categories, ideal travelers, standard inclusions, and check-in times in India
              </caption>
              <thead>
                <tr className="bg-stone-900 text-white">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Stay Category
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Best Suited For
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Common Inclusions
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Standard Check-In / Out
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {stayComparison.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {row.category}
                    </td>
                    <td className="px-6 py-4 text-stone-600">{row.idealFor}</td>
                    <td className="px-6 py-4 text-stone-600">{row.inclusions}</td>
                    <td className="px-6 py-4 font-medium text-stone-800">
                      {row.checkIn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Guest Policies & Important Details */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-stone-900">
            Essential Hotel Booking Guidelines &amp; Travel Tips
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guestGuidelines.map((guide) => {
              const Icon = guide.icon;
              return (
                <div
                  key={guide.title}
                  className="rounded-2xl border border-stone-200 bg-slate-50 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-base font-bold text-stone-900">
                    {guide.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {guide.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Internal SEO Links */}
        <div className="mt-12 rounded-3xl border border-stone-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-bold text-stone-900">
                Browse Hotels by Popular City &amp; Related Services
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Explore city-specific stays or pair your hotel with airport cabs
                and holiday packages.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/cabs"
                className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-gold/90"
              >
                Book Airport &amp; City Cabs
              </Link>
              <Link
                href="/packages"
                className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-800 transition hover:border-gold hover:text-gold"
              >
                Explore Tour Packages
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {popularCityLinks.map((city) => (
              <Link
                key={city.href}
                href={city.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-gold hover:text-gold"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {city.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
