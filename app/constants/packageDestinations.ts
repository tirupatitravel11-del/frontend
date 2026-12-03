import { featuredPackages } from "./featuredPackages";
import { popularPackages } from "./packages";

export interface DestinationDetail {
  id: number;
  name: string;
  slug: string;
  description: string;
  seoOverview: string;
  bestTime: string;
  idealDuration: string;
  startingPrice: string;
  packageCount: string;
  highlights: string[];
  route: string[];
  tripType: string;
}

export const destinationDetails: DestinationDetail[] = [
  {
    id: 1,
    name: "Goa",
    slug: "goa",
    description: "Beach Holidays • Water Sports • Nightlife",
    seoOverview:
      "Plan a sun-soaked Goa holiday with golden beaches, water sports at Baga and Calangute, Old Goa heritage churches, and Mandovi River sunset cruises.",
    bestTime: "October – March",
    idealDuration: "4 Days / 3 Nights",
    startingPrice: "₹8,999",
    packageCount: "45+ Packages",
    highlights: ["Baga Beach", "Fort Aguada", "Mandovi Cruise"],
    route: ["Baga", "Anjuna", "Vagator", "Panjim"],
    tripType: "Family & Couples",
  },
  {
    id: 2,
    name: "Kashmir",
    slug: "kashmir",
    description: "Snow Mountains • Houseboats • Valleys",
    seoOverview:
      "Experience paradise on earth with Srinagar Dal Lake Shikara rides, Gulmarg Gondola snow views, Sonamarg glaciers, and Pahalgam river valleys.",
    bestTime: "March – October",
    idealDuration: "5 Days / 4 Nights",
    startingPrice: "₹14,999",
    packageCount: "32+ Packages",
    highlights: ["Dal Lake", "Gulmarg", "Pahalgam"],
    route: ["Srinagar", "Sonamarg", "Gulmarg", "Pahalgam"],
    tripType: "Honeymoon & Family",
  },
  {
    id: 3,
    name: "Kerala",
    slug: "kerala",
    description: "Backwaters • Tea Gardens • Nature",
    seoOverview:
      "Unwind in God's Own Country with Alleppey backwater houseboats, Munnar misty tea plantations, Thekkady spice gardens, and Kovalam beaches.",
    bestTime: "September – March",
    idealDuration: "5 Days / 4 Nights",
    startingPrice: "₹12,999",
    packageCount: "40+ Packages",
    highlights: ["Alleppey Houseboat", "Munnar", "Kovalam"],
    route: ["Kochi", "Alleppey", "Munnar", "Kovalam"],
    tripType: "Family & Honeymoon",
  },
  {
    id: 4,
    name: "Rajasthan",
    slug: "rajasthan",
    description: "Palaces • Desert Safari • Heritage",
    seoOverview:
      "Step into royal Indian heritage with Jaipur's Amber Fort and Hawa Mahal, Udaipur lakes, Jodhpur forts, and Jaisalmer Sam Sand Dunes desert safaris.",
    bestTime: "October – March",
    idealDuration: "6 Days / 5 Nights",
    startingPrice: "₹11,999",
    packageCount: "38+ Packages",
    highlights: ["Amber Fort", "Jaisalmer Safari", "Hawa Mahal"],
    route: ["Jaipur", "Pushkar", "Jodhpur", "Jaisalmer"],
    tripType: "Heritage & Cultural",
  },
  {
    id: 5,
    name: "Himachal Pradesh",
    slug: "himachal",
    description: "Shimla • Manali • Adventure",
    seoOverview:
      "Escape to cool Himalayan hill stations covering Shimla Mall Road, Kufri snow points, Solang Valley adventure sports, and Rohtang Pass excursions.",
    bestTime: "March – June & Dec – Feb",
    idealDuration: "5 Days / 4 Nights",
    startingPrice: "₹9,999",
    packageCount: "36+ Packages",
    highlights: ["Shimla", "Manali", "Solang Valley"],
    route: ["Chandigarh", "Shimla", "Kullu", "Manali"],
    tripType: "Adventure & Family",
  },
  {
    id: 6,
    name: "Ladakh",
    slug: "ladakh",
    description: "Road Trips • Pangong Lake • Mountains",
    seoOverview:
      "Embark on an unforgettable high-altitude road expedition across Leh monasteries, Khardung La Pass, Nubra Valley dunes, and Pangong Tso Lake.",
    bestTime: "May – September",
    idealDuration: "7 Days / 6 Nights",
    startingPrice: "₹19,999",
    packageCount: "15+ Packages",
    highlights: ["Pangong Lake", "Nubra Valley", "Khardung La"],
    route: ["Leh", "Sham Valley", "Nubra", "Pangong"],
    tripType: "Adventure & Bikers",
  },
  {
    id: 8,
    name: "North East",
    slug: "north-east",
    description: "Shillong • Gangtok • Waterfalls",
    seoOverview:
      "Explore lush misty hills, Cherrapunji living root bridges, crystal-clear Dawki waters, Gangtok monasteries, and alpine Tsomgo Lake.",
    bestTime: "October – May",
    idealDuration: "6 Days / 5 Nights",
    startingPrice: "₹18,999",
    packageCount: "22+ Packages",
    highlights: ["Cherrapunji", "Dawki", "Tsomgo Lake"],
    route: ["Guwahati", "Shillong", "Cherrapunji", "Gangtok"],
    tripType: "Nature & Adventure",
  },
  {
    id: 9,
    name: "Uttarakhand",
    slug: "uttarakhand",
    description: "Rishikesh • Mussoorie • Char Dham",
    seoOverview:
      "Discover sacred Himalayan rivers and hill stations with Haridwar Ganga Aarti, Rishikesh river rafting, Mussoorie Kempty Falls, and Char Dham yatras.",
    bestTime: "March – June & Sep – Nov",
    idealDuration: "4 Days / 3 Nights",
    startingPrice: "₹10,499",
    packageCount: "28+ Packages",
    highlights: ["Mussoorie", "Rishikesh", "Haridwar"],
    route: ["Dehradun", "Mussoorie", "Rishikesh", "Haridwar"],
    tripType: "Spiritual & Adventure",
  },
  {
    id: 10,
    name: "Tamil Nadu",
    slug: "tamil-nadu",
    description: "Temple Tours • Ooty • Heritage",
    seoOverview:
      "Journey through South India's architectural marvels from Mahabalipuram shore temples and Thanjavur Brihadeeswarar to Madurai Meenakshi and Rameswaram.",
    bestTime: "October – March",
    idealDuration: "5 Days / 4 Nights",
    startingPrice: "₹13,499",
    packageCount: "24+ Packages",
    highlights: ["Mahabalipuram", "Madurai", "Rameswaram"],
    route: ["Chennai", "Mahabalipuram", "Madurai", "Rameswaram"],
    tripType: "Pilgrimage & Heritage",
  },
  {
    id: 11,
    name: "Gujarat",
    slug: "gujarat",
    description: "Rann of Kutch • Gir Safari • Somnath",
    seoOverview:
      "Experience vibrant culture and sacred shrines across Ahmedabad heritage, White Rann of Kutch, Gir Asiatic Lion Safari, Somnath, and Dwarka.",
    bestTime: "November – February",
    idealDuration: "5 Days / 4 Nights",
    startingPrice: "₹13,999",
    packageCount: "19+ Packages",
    highlights: ["White Rann", "Somnath", "Dwarka"],
    route: ["Ahmedabad", "Kutch", "Somnath", "Dwarka"],
    tripType: "Culture & Spiritual",
  },
  {
    id: 12,
    name: "Sikkim",
    slug: "sikkim",
    description: "Gangtok • Monasteries • Nature",
    seoOverview:
      "Breathe in crisp Himalayan views around Gangtok, Rumtek Monastery, Baba Mandir, Tsomgo Lake, and Pelling's Kanchenjunga viewpoints.",
    bestTime: "March – June & Oct – Dec",
    idealDuration: "6 Days / 5 Nights",
    startingPrice: "₹16,499",
    packageCount: "18+ Packages",
    highlights: ["Gangtok", "Tsomgo Lake", "Pelling"],
    route: ["Bagdogra", "Gangtok", "Pelling"],
    tripType: "Nature & Mountains",
  },
  {
    id: 13,
    name: "Odisha",
    slug: "odisha",
    description: "Puri • Konark • Chilika Lake",
    seoOverview:
      "Visit Puri Jagannath Temple, UNESCO-listed Konark Sun Temple, Bhubaneswar heritage shrines, and Asia's largest coastal lagoon at Chilika Lake.",
    bestTime: "October – March",
    idealDuration: "4 Days / 3 Nights",
    startingPrice: "₹11,499",
    packageCount: "14+ Packages",
    highlights: ["Jagannath Temple", "Konark Sun Temple", "Chilika Lake"],
    route: ["Bhubaneswar", "Konark", "Puri"],
    tripType: "Spiritual & Culture",
  },
  {
    id: 14,
    name: "Punjab",
    slug: "punjab",
    description: "Golden Temple • Wagah Border",
    seoOverview:
      "Celebrate Punjabi hospitality with serene visits to Amritsar's Sri Harmandir Sahib (Golden Temple), Jallianwala Bagh, and the Attari-Wagah Border ceremony.",
    bestTime: "October – March",
    idealDuration: "3 Days / 2 Nights",
    startingPrice: "₹7,999",
    packageCount: "12+ Packages",
    highlights: ["Golden Temple", "Wagah Border", "Jallianwala Bagh"],
    route: ["Amritsar", "Wagah Border"],
    tripType: "Spiritual & Heritage",
  },
  {
    id: 15,
    name: "Madhya Pradesh",
    slug: "madhya-pradesh",
    description: "Wildlife • Khajuraho • Heritage",
    seoOverview:
      "Spot Royal Bengal Tigers at Bandhavgarh and Kanha National Parks, glide through Bhedaghat Marble Rocks, and explore Madhya Pradesh's timeless heritage.",
    bestTime: "October – June",
    idealDuration: "5 Days / 4 Nights",
    startingPrice: "₹15,499",
    packageCount: "16+ Packages",
    highlights: ["Bandhavgarh", "Kanha", "Bhedaghat"],
    route: ["Jabalpur", "Bandhavgarh", "Kanha"],
    tripType: "Wildlife & Safari",
  },
];

const SLUG_ALIASES: Record<string, string> = {
  "leh-ladakh": "ladakh",
  "himachal-pradesh": "himachal",
};

export function normalizeDestinationSlug(rawSlug: string): string {
  const clean = rawSlug.trim().toLowerCase();
  return SLUG_ALIASES[clean] || clean;
}

export function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getDestinationMeta(rawSlug: string): DestinationDetail {
  const normalized = normalizeDestinationSlug(rawSlug);
  const found = destinationDetails.find((item) => item.slug === normalized);
  if (found) return found;

  const displayName = formatSlugTitle(normalized || "India");
  return {
    id: 0,
    name: displayName,
    slug: normalized,
    description: `Custom Sightseeing • Verified Hotels • Private Cab Transfers`,
    seoOverview: `Explore customized ${displayName} tour packages with verified hotel stays, private AC cab transfers, and curated sightseeing with Tirupati Travels.`,
    bestTime: "Year-round",
    idealDuration: "4–6 Days",
    startingPrice: "₹9,999",
    packageCount: "Custom Packages",
    highlights: [`${displayName} Sightseeing`, "Verified Hotels", "Private Cab"],
    route: [displayName],
    tripType: "Family & Custom Tours",
  };
}

function parseDays(duration?: string): number {
  const match = duration?.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 4;
}

function parsePrice(price?: string | number): number {
  if (typeof price === "number") return price;
  const numeric = Number.parseFloat(String(price || "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

export function getFallbackPackagesForCity(rawSlug: string) {
  const normalized = normalizeDestinationSlug(rawSlug);

  const matchingPopular = popularPackages
    .filter((pkg) => normalizeDestinationSlug(pkg.slug) === normalized)
    .map((pkg) => ({
      id: `popular-${pkg.id}`,
      _id: `popular-${pkg.id}`,
      title: pkg.title,
      slug: pkg.slug,
      citySlug: normalized,
      featuredImage: pkg.image,
      days: parseDays(pkg.duration),
      startingPrice: pkg.price,
      shortDescription: pkg.description,
      tags: pkg.tags || [],
      highlights: pkg.highlights || [],
      duration: pkg.duration,
      groupSize: pkg.groupSize,
      route: pkg.route || [],
    }));

  const matchingFeatured = featuredPackages
    .filter((pkg) => normalizeDestinationSlug(pkg.citySlug) === normalized)
    .filter(
      (fp) =>
        !matchingPopular.some(
          (pp) => pp.title.toLowerCase() === fp.title.toLowerCase(),
        ),
    )
    .map((pkg) => ({
      id: `featured-${pkg.id}`,
      _id: `featured-${pkg.id}`,
      title: pkg.title,
      slug: pkg.packageSlug,
      citySlug: normalized,
      featuredImage: pkg.image,
      days: parseDays(pkg.duration),
      startingPrice: pkg.price,
      shortDescription: `Explore ${pkg.title} (${pkg.duration}) with curated stays, sightseeing, and private transfers.`,
      tags: ["Popular", "Sightseeing", "Private Trip"],
      highlights: [pkg.title, pkg.duration, "Verified Stay"],
      duration: pkg.duration,
      groupSize: "2-8 People",
      route: [],
    }));

  return [...matchingPopular, ...matchingFeatured];
}

export function findFallbackPackageDetail(citySlug: string, packageSlug: string) {
  const normalizedCity = normalizeDestinationSlug(citySlug);
  const normalizedPkg = normalizeDestinationSlug(packageSlug);

  const featured = featuredPackages.find(
    (item) =>
      (normalizeDestinationSlug(item.citySlug) === normalizedCity ||
        item.citySlug === citySlug) &&
      item.packageSlug === packageSlug,
  );

  if (featured) {
    return {
      title: featured.title,
      slug: featured.packageSlug,
      days: parseDays(featured.duration),
      featuredImage: featured.image,
      startingPrice: parsePrice(featured.price),
      pricingBasis: "Per Person",
      maxGuests: 8,
      tags: ["Sightseeing", "Family Friendly", "Private Trip"],
      shortDescription: `Explore ${featured.title} with a comfortable itinerary, scenic destinations, and memorable experiences.`,
      description: `Enjoy a carefully planned ${featured.title} package designed for a smooth and memorable journey.`,
      inclusions: [
        "Verified hotel accommodation",
        "Daily breakfast",
        "Private AC cab for transfers & sightseeing",
        "Experienced driver & fuel charges",
      ],
      exclusions: [
        "Airfare / train fare",
        "Monument entry tickets & optional activities",
        "Personal expenses",
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival and Exploration",
          activities: [
            "Arrive at your destination and check in.",
            "Begin exploring the highlights of the package.",
          ],
          overnight: formatSlugTitle(normalizedCity),
        },
      ],
      highlights: [
        "Comfortable travel itinerary",
        "Local sightseeing experiences",
        "Dedicated trip support",
      ],
    };
  }

  const popular = popularPackages.find(
    (item) =>
      item.slug === packageSlug ||
      normalizeDestinationSlug(item.slug) === normalizedPkg ||
      normalizeDestinationSlug(item.slug) === normalizedCity,
  );

  if (!popular) return null;

  return {
    title: popular.title,
    slug: popular.slug,
    days: parseDays(popular.duration),
    featuredImage: popular.image,
    startingPrice: parsePrice(popular.price),
    pricingBasis: popular.pricingBasis || "Per Person",
    maxGuests: popular.maxGuests || 8,
    tags: popular.tags || ["Sightseeing", "Holiday Package"],
    shortDescription: popular.description,
    description: `${popular.description} Route covered: ${(popular.route || []).join(" → ")}. Ideal for ${popular.type || "families and groups"} (${popular.duration}).`,
    inclusions: popular.inclusions || [],
    exclusions: popular.exclusions || [],
    itinerary: popular.itinerary || [],
    highlights: popular.highlights || [],
  };
}
