export interface TestimonialItem {
  id: number;
  name: string;
  location: string;
  date: string;
  dateLabel: string;
  routeLabel: string;
  routeHref: string;
  vehicle: string;
  rating: number;
  review: string;
  image: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "New Delhi",
    date: "2026-02-14",
    dateLabel: "14 Feb 2026",
    routeLabel: "Delhi to Ayodhya Taxi",
    routeHref: "/route/delhi-to-ayodhya-taxi",
    vehicle: "Toyota Innova Crysta",
    rating: 5,
    review:
      "Booked a Delhi to Ayodhya Innova Crysta for our parents' Ram Mandir darshan. Driver arrived 15 minutes early, drove steadily on the Agra–Lucknow Expressway, and shared toll receipts clearly.",
    image: "/testimonials/user1.jpg",
  },
  {
    id: 2,
    name: "Priya Verma",
    location: "Lucknow",
    date: "2026-01-27",
    dateLabel: "27 Jan 2026",
    routeLabel: "Lucknow to Ayodhya Cab",
    routeHref: "/route/lucknow-to-ayodhya-taxi",
    vehicle: "Maruti Swift Dzire",
    rating: 5,
    review:
      "Smooth same-day family trip from Lucknow airport to Ayodhya Dham via NH-27. Clean AC sedan, polite chauffeur, and GST invoice was sent right after drop.",
    image: "/testimonials/user2.jpg",
  },
  {
    id: 3,
    name: "Amit Singh",
    location: "Prayagraj",
    date: "2026-01-11",
    dateLabel: "11 Jan 2026",
    routeLabel: "Varanasi to Prayagraj Taxi",
    routeHref: "/route/varanasi-to-prayagraj-taxi",
    vehicle: "Maruti Ertiga",
    rating: 5,
    review:
      "Seamless NH-19 transfer between Varanasi Cantt and Sangam area in Prayagraj with six bags. Upfront one-way price matched the final bill without any extra surprise.",
    image: "/testimonials/user3.jpg",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    location: "Kanpur",
    date: "2025-12-22",
    dateLabel: "22 Dec 2025",
    routeLabel: "Varanasi to Ayodhya Taxi",
    routeHref: "/route/varanasi-to-ayodhya-taxi",
    vehicle: "12 Seater Tempo Traveller",
    rating: 5,
    review:
      "Our extended family of 11 travelled from Varanasi to Ayodhya with evening Saryu Aarti and Kashi sightseeing stops. Spacious pushback seats and dependable coordination.",
    image: "/testimonials/user4.jpg",
  },
];
