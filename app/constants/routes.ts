import { ROUTES } from "@/app/lib/api/route-data/-helper";
import { getStartingFareForRoute } from "@/app/lib/api/route-data/route-generator";

const FEATURED_SLUGS = [
  { slug: "lucknow-to-ayodhya", image: "/lucknow.jpg", popular: true },
  { slug: "ayodhya-to-varanasi", image: "/services_darshan.jpg", popular: true },
  { slug: "varanasi-to-prayagraj", image: "/boat5.jpg", popular: true },
  { slug: "delhi-to-ayodhya", image: "/delhi.jpg", popular: true },
  { slug: "ayodhya-to-prayagraj", image: "/Hero-2.jpg", popular: false },
  { slug: "varanasi-to-gorakhpur", image: "/boat5.jpg", popular: false },
  { slug: "lucknow-to-varanasi", image: "/lucknow.jpg", popular: true },
  { slug: "ayodhya-to-naimisharanya", image: "/Hero-2.jpg", popular: false },
  { slug: "varanasi-to-sarnath", image: "/Hero-4.jpg", popular: true },
  { slug: "ayodhya-to-mathura", image: "/Hero-2.jpg", popular: false },
];

export const popularRoutes = FEATURED_SLUGS.map((item, idx) => {
  const route = ROUTES.find((r) => r.slug === item.slug);
  const distanceKm = route?.distance ?? 150;
  return {
    id: idx + 1,
    slug: item.slug,
    from: route?.fromCity ?? "Lucknow",
    to: route?.toCity ?? "Ayodhya",
    distance: `${distanceKm} km`,
    duration: route?.duration ?? "3 - 3.5 hrs",
    fare: getStartingFareForRoute(distanceKm),
    image: item.image,
    popular: item.popular,
  };
});
