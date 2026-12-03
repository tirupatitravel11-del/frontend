import Link from "next/link";
import {
  CarFront,
  CheckCircle2,
  Compass,
  Heart,
  Landmark,
  MapPin,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";

const packageTypes = [
  {
    icon: Users,
    title: "Family Holiday Packages",
    tag: "All Ages",
    description:
      "Balanced itineraries featuring comfortable hotels, kid-friendly sightseeing, relaxed travel hours, and private AC cabs or SUVs for stress-free family vacations.",
    highlights: ["Spacious Family Rooms", "Private AC Cab", "Flexible Pace"],
  },
  {
    icon: Heart,
    title: "Honeymoon & Couple Getaways",
    tag: "Romantic Escapes",
    description:
      "Scenic retreats to Kashmir, Kerala houseboats, Goa beaches, Shimla-Manali, and Udaipur with handpicked resorts, private transfers, and sunset experiences.",
    highlights: ["Boutique Resorts & Houseboats", "Private Chauffeur", "Custom Add-Ons"],
  },
  {
    icon: Landmark,
    title: "Spiritual & Pilgrimage Tours",
    tag: "Sacred Yatras",
    description:
      "Well-coordinated temple tours covering Varanasi, Ayodhya, Prayagraj, Char Dham, Tirupati, and South India temples with senior-friendly hotels and experienced drivers.",
    highlights: ["Near-Temple Stays", "Senior-Friendly Planning", "Group Tempo Options"],
  },
  {
    icon: CarFront,
    title: "Group & Corporate Tour Packages",
    tag: "6 to 24+ Guests",
    description:
      "End-to-end group trips backed by 12-seater, 16-seater, 20-seater, and 24-seater Tempo Travellers or luxury Force Urbania vans with coordinated hotel blocks.",
    highlights: ["Tempo Traveller & Urbania", "Group Room Blocks", "Dedicated Support"],
  },
];

const standardInclusions = [
  "Verified hotel or houseboat accommodation as per plan",
  "Daily breakfast (and dinner in MAP/CP packages as specified)",
  "Private AC vehicle for airport/station transfers and sightseeing",
  "Experienced local & hill drivers with driver allowance",
  "Fuel, state permits, and standard route tolls as listed",
  "24/7 trip coordination and WhatsApp/phone support",
];

const standardExclusions = [
  "Airfare or train tickets (unless requested in custom quote)",
  "Monument entry fees, ropeway, or boating tickets unless specified",
  "Optional adventure activities (paragliding, rafting, skiing)",
  "Personal expenses, laundry, room heater, or camera fees",
  "Extra kilometers or sightseeing detours outside the agreed itinerary",
  "Anything not explicitly mentioned under package inclusions",
];

const seasonalGuide = [
  {
    destination: "Kashmir, Ladakh & Himachal",
    idealDuration: "5 to 8 Days",
    bestMonths: "March – October (Dec – Feb for Snow)",
    highlights: "Srinagar Houseboats, Gulmarg, Manali, Pangong Lake",
  },
  {
    destination: "Kerala & Goa",
    idealDuration: "4 to 6 Days",
    bestMonths: "October – March",
    highlights: "Munnar Tea Gardens, Alleppey Backwaters, North & South Goa",
  },
  {
    destination: "Rajasthan & Gujarat",
    idealDuration: "5 to 7 Days",
    bestMonths: "October – March",
    highlights: "Jaipur Forts, Udaipur Lakes, Jaisalmer Safari, Rann of Kutch",
  },
  {
    destination: "Uttarakhand, Sikkim & North East",
    idealDuration: "5 to 8 Days",
    bestMonths: "March – June & September – November",
    highlights: "Rishikesh, Nainital, Gangtok, Shillong, Char Dham",
  },
];

const packageLinks = [
  { name: "Goa Packages", href: "/packages/goa" },
  { name: "Kashmir Packages", href: "/packages/kashmir" },
  { name: "Kerala Packages", href: "/packages/kerala" },
  { name: "Rajasthan Packages", href: "/packages/rajasthan" },
  { name: "Himachal Packages", href: "/packages/himachal" },
  { name: "Ladakh Packages", href: "/packages/ladakh" },
  { name: "Uttarakhand Packages", href: "/packages/uttarakhand" },
  { name: "Sikkim Packages", href: "/packages/sikkim" },
];

export default function PackageMoreDetails() {
  const packageServiceSchema = {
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
            name: "Tour Packages",
            item: "https://tirupatitravel.in/packages",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Custom India Tour & Holiday Packages",
        description:
          "Customizable India holiday packages with hotel accommodation, private cab or Tempo Traveller transfers, sightseeing, and 24/7 travel assistance by Tirupati Travels.",
        url: "https://tirupatitravel.in/packages",
        serviceType: "Tour Operator & Holiday Packages",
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
      id="package-more-details"
      className="border-b border-slate-200 bg-white py-12 md:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(packageServiceSchema),
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-gold">
            More Package Details
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Complete Guide to Our India Tour &amp; Holiday Packages
          </h2>
          <p className="mt-5 text-base leading-7 text-stone-600 sm:text-lg">
            Every Tirupati Travels tour package is designed for clarity, comfort,
            and flexibility. Explore what is included in our packages, compare
            regional travel seasons, and customize your hotels, sightseeing, and
            vehicle type to match your budget and group size.
          </p>
        </div>

        {/* 4 Package Style Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {packageTypes.map((item) => {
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

        {/* Standard Inclusions vs Exclusions */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/40 p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900">
                  What Is Generally Included
                </h3>
                <p className="text-xs text-stone-600">
                  Standard inclusions across most customizable holiday packages
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {standardInclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-stone-700"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-slate-50 p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-200 text-stone-700">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900">
                  Typical Exclusions &amp; Optional Add-Ons
                </h3>
                <p className="text-xs text-stone-600">
                  Items billed separately or added on request in custom quotes
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {standardExclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-stone-700"
                >
                  <XCircle className="mt-1 h-4 w-4 shrink-0 text-stone-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regional Season & Duration Guide Table */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 bg-slate-50 px-6 py-5">
            <h3 className="text-xl font-bold text-stone-900">
              India Tour Destinations: Best Seasons &amp; Recommended Durations
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Use this quick travel planning table to pick the right destination
              and trip length for your upcoming holiday.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">
                India tour package destinations with recommended durations, best months to visit, and top attractions
              </caption>
              <thead>
                <tr className="bg-stone-900 text-white">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Region / States
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Recommended Duration
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Best Time to Visit
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Top Highlights
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {seasonalGuide.map((row) => (
                  <tr key={row.destination} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {row.destination}
                    </td>
                    <td className="px-6 py-4 text-stone-700">
                      {row.idealDuration}
                    </td>
                    <td className="px-6 py-4 font-medium text-gold">
                      {row.bestMonths}
                    </td>
                    <td className="px-6 py-4 text-stone-600">{row.highlights}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Internal SEO Links */}
        <div className="mt-12 rounded-3xl border border-stone-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-bold text-stone-900">
                Explore Destination Tour Packages &amp; Travel Services
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Jump directly to popular destination itineraries or add verified
                hotels and experiences to your trip.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/hotel"
                className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-gold/90"
              >
                Browse Hotels
              </Link>
              <Link
                href="/experiences"
                className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-800 transition hover:border-gold hover:text-gold"
              >
                View Experiences
              </Link>
              <Link
                href="/cabs"
                className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-800 transition hover:border-gold hover:text-gold"
              >
                Cab Rentals
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {packageLinks.map((pkg) => (
              <Link
                key={pkg.href}
                href={pkg.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-gold hover:text-gold"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {pkg.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
