import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Compass,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const experienceHighlights = [
  {
    icon: Landmark,
    title: "Spiritual & Temple Heritage Trails",
    tag: "Sacred Journeys",
    description:
      "Guided temple visits, evening aarti experiences, and heritage walks across Varanasi, Ayodhya, Prayagraj, Tirupati, Rishikesh, and Madurai with respectful local coordination.",
    points: ["Verified Local Guides", "Smooth Darshan Planning", "Cab Pickup & Drop"],
  },
  {
    icon: Compass,
    title: "Mountain & Adventure Expeditions",
    tag: "Outdoor Thrills",
    description:
      "Scenic valley excursions, Shikara rides in Kashmir, high-altitude road trips in Ladakh and Himachal, and river rafting or trekking experiences in Uttarakhand and North East India.",
    points: ["Experienced Hill Drivers", "Safety-Checked Gear", "Flexible Pacing"],
  },
  {
    icon: Sparkles,
    title: "Coastal, Backwater & Cultural Immersion",
    tag: "Local Life",
    description:
      "Kerala houseboat cruises, Goa water sports, Rajasthan palace and desert folk evenings, street-food trails, and traditional arts & craft workshops led by regional specialists.",
    points: ["Small Group Attention", "Authentic Local Hosts", "Custom Add-Ons"],
  },
  {
    icon: Users,
    title: "Private Family & Group Experiences",
    tag: "Tailored Trips",
    description:
      "Customize timings, vehicle sizes (Sedan, SUV, Tempo Traveller, or Force Urbania), and activity intensity for senior citizens, kids, couples, or corporate retreats.",
    points: ["Private & Group Options", "Hotel + Cab Bundles", "24/7 Trip Support"],
  },
];

const regionalGuide = [
  {
    region: "Varanasi, Ayodhya & Prayagraj",
    signature: "Ganga Aarti, Boat Rides & Temple Walks",
    bestSeason: "October – March",
    duration: "Half Day to 3 Days",
  },
  {
    region: "Jaipur, Udaipur & Jodhpur",
    signature: "Heritage Forts, Havelis & Desert Safari",
    bestSeason: "October – March",
    duration: "4 Hours to 2 Days",
  },
  {
    region: "Kerala & Goa",
    signature: "Alleppey Houseboats, Spice Trails & Water Sports",
    bestSeason: "October – May",
    duration: "3 Hours to 24 Hours",
  },
  {
    region: "Kashmir, Himachal & Ladakh",
    signature: "Shikara Rides, Snow Valleys & Monasteries",
    bestSeason: "March – October",
    duration: "Full Day to Multi-Day",
  },
];

const planningTips = [
  {
    icon: CalendarCheck,
    title: "Advance Slot & Weather Planning",
    description:
      "Seasonal activities such as Shikara rides, houseboat stays, desert safaris, and temple visits fill quickly on weekends and holidays—booking early secures preferred slots.",
  },
  {
    icon: ShieldCheck,
    title: "Safety, Dress Code & Local Etiquette",
    description:
      "Our team briefs guests in advance on modest temple dress codes, footwear rules, altitude acclimatization tips, and safety guidelines for water or mountain activities.",
  },
];

const quickLinks = [
  { label: "Explore Tour Packages", href: "/packages" },
  { label: "Book Verified Hotels", href: "/hotel" },
  { label: "Outstation & Local Cabs", href: "/cabs" },
  { label: "Boat & Cruise Rides", href: "/boats" },
  { label: "Browse Destinations", href: "/destinations" },
  { label: "Plan a Custom Trip", href: "/contact-us" },
];

export default function ExperienceMoreDetails() {
  const experienceSchema = {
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
            name: "Experiences",
            item: "https://tirupatitravel.in/experiences",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Curated Travel Experiences & Guided Activities Across India",
        description:
          "Book authentic cultural tours, spiritual temple visits, houseboat cruises, adventure activities, and local sightseeing experiences across India with Tirupati Travels.",
        url: "https://tirupatitravel.in/experiences",
        serviceType: "Guided Travel Experiences & Local Sightseeing",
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
      id="experience-more-details"
      className="border-b border-slate-200 bg-white py-12 md:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(experienceSchema),
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-gold">
            More Experience Details
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Everything You Should Know About Our India Travel Experiences
          </h2>
          <p className="mt-5 text-base leading-7 text-stone-600 sm:text-lg">
            From sacred temple visits and guided heritage walks to backwater
            cruises, culinary tours, and Himalayan adventures, Tirupati Travels
            connects you with trusted local guides, comfortable cab transfers,
            and transparent itineraries across India.
          </p>
        </div>

        {/* 4 Highlight Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {experienceHighlights.map((item) => {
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
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Regional Guide Table */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 bg-slate-50 px-6 py-5">
            <h3 className="text-xl font-bold text-stone-900">
              Popular Experience Regions, Seasons &amp; Durations
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Plan your activities around the ideal travel months and trip
              durations across India.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">
                Regional travel experiences in India with signature activities, best seasons, and typical durations
              </caption>
              <thead>
                <tr className="bg-stone-900 text-white">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Region / Destinations
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Signature Experiences
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Best Season
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Typical Duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {regionalGuide.map((row) => (
                  <tr key={row.region} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {row.region}
                    </td>
                    <td className="px-6 py-4 text-stone-600">{row.signature}</td>
                    <td className="px-6 py-4 font-medium text-gold">
                      {row.bestSeason}
                    </td>
                    <td className="px-6 py-4 text-stone-700">{row.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Planning Tips + Internal SEO Links */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {planningTips.map((tip) => {
            const Icon = tip.icon;
            return (
              <div
                key={tip.title}
                className="rounded-2xl border border-stone-200 bg-slate-50 p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900">
                    {tip.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {tip.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-stone-200 bg-slate-50 p-6 sm:p-8">
          <h3 className="text-xl font-bold text-stone-900">
            Combine Experiences with Hotels, Cabs &amp; Holiday Packages
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Build a complete India travel itinerary with verified stays,
            intercity taxis, and full holiday packages.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-gold hover:text-gold"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
