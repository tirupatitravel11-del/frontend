import { ROUTES } from "@/app/lib/api/route-data/-helper";
import { calculateFare } from "@/app/lib/api/route-data/route-generator";

const kanpurLucknow = ROUTES.find((r) => r.slug === "kanpur-to-lucknow") || {
  distance: 90,
  duration: "2 - 2.5 hrs",
};
const varanasiAyodhya = ROUTES.find((r) => r.slug === "varanasi-to-ayodhya") || {
  distance: 210,
  duration: "4 - 4.5 hrs",
};

export const cabRoutes = [
  {
    id: 1,
    slug: "kanpur-to-lucknow",
    origin: "Kanpur",
    destination: "Lucknow",
    distance: `${kanpurLucknow.distance} km`,
    duration: kanpurLucknow.duration,
    toll: "Approx. ₹120",
    tags: ["uttar-pradesh", "airport", "popular"],
    image: "/lucknow.jpg",
    vehicles: [
      {
        type: "Sedan",
        name: "Swift Dzire / Etios",
        seating: 4,
        oneWayPrice: calculateFare(kanpurLucknow.distance, 11).oneWayFare,
        roundTripPrice: calculateFare(kanpurLucknow.distance, 11).roundTripFare,
      },
      {
        type: "Premium SUV",
        name: "Toyota Innova Crysta",
        seating: 7,
        oneWayPrice: calculateFare(kanpurLucknow.distance, 18).oneWayFare,
        roundTripPrice: calculateFare(kanpurLucknow.distance, 18).roundTripFare,
      },
      {
        type: "Tempo Traveller",
        name: "12 Seater Tempo Traveller",
        seating: 12,
        oneWayPrice: calculateFare(kanpurLucknow.distance, 22).oneWayFare,
        roundTripPrice: calculateFare(kanpurLucknow.distance, 22).roundTripFare,
      },
    ],
  },
  {
    id: 2,
    slug: "varanasi-to-ayodhya",
    origin: "Varanasi",
    destination: "Ayodhya",
    distance: `${varanasiAyodhya.distance} km`,
    duration: varanasiAyodhya.duration,
    toll: "Approx. ₹260",
    tags: ["uttar-pradesh", "pilgrimage", "popular"],
    image: "/services_darshan.jpg",
    vehicles: [
      {
        type: "Sedan",
        name: "Swift Dzire / Etios",
        seating: 4,
        oneWayPrice: calculateFare(varanasiAyodhya.distance, 11).oneWayFare,
        roundTripPrice: calculateFare(varanasiAyodhya.distance, 11).roundTripFare,
      },
      {
        type: "Premium SUV",
        name: "Toyota Innova Crysta",
        seating: 7,
        oneWayPrice: calculateFare(varanasiAyodhya.distance, 18).oneWayFare,
        roundTripPrice: calculateFare(varanasiAyodhya.distance, 18).roundTripFare,
      },
    ],
  },
];
