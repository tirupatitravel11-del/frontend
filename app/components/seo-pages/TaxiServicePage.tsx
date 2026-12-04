import Link from "next/link";
import { MapPin, Calendar, Clock } from "lucide-react";
import type { SeoPageData } from "@/app/data/seoPages";
import WhyBookWithUs from "../Cab/Cabhub/WhyTrustUs";
import VehicleFleet from "../Cab/Cabhub/VehicleFleet";
import WhyChooseUs from "@/_components/WhyChooseUs";
import HowItWorks from "../AirportTransfer/HowItWorks";
import OurServices from "@/_components/seo/OurServices";
import HowToBook from "@/_components/Howtobook";
import Testimonials from "../Home/Testimonials";
import HowToBookIt from "@/_components/seo/HowToBookIt";
import TaxiFaq from "@/_components/TaxiFaq";
import SafetyFeatures from "@/_components/seo/SafetyFeatures";
import PopularRoutes from "@/_components/PopularRoutes";
import { generatePopularRoutes } from "@/app/lib/api/route-data/route-generator";
import UniversalSeoBookingForm from "./UniversalSeoBookingForm";
import AyodhyaRoutesSection from "@/_components/AyodhyaRoutesSection";
import LucknowRoutesSection from "@/_components/LucknowRoutesSection";
import VaranasiRoutesSection from "@/_components/VaranasiRoutesSection";
import PrayagrajRoutesSection from "@/_components/PrayagrajRoutesSection";
import VindhyachalRoutesSection from "@/_components/VindhyachalRoutesSection";
import TaxiFAQ from "../Cab/Cabhub/TaxiFAQ";
import {
  ServiceOverviewAndMap,
  ServiceFareCalculator,
  ServiceDestinationsAndStops,
  ServiceRouteDetails,
  ServicePurposesAndPickups,
  ServiceBookingInfo,
} from "./ServiceFormatSections";

export default function TaxiServicePage({ page }: { page: SeoPageData }) {
  return <ServicePage page={page} icon="CAR" />;
}

function ServicePage({ page, icon }: { page: SeoPageData; icon: string }) {
  const { slug, title, description, intro, highlights, popularTrips, city } =
    page;
  const popularRoutes = generatePopularRoutes(page.city, "");
  const isAyodhya =
    city?.toLowerCase() === "ayodhya" || slug?.toLowerCase().includes("ayodhya");
  const isLucknow =
    city?.toLowerCase() === "lucknow" || slug?.toLowerCase().includes("lucknow");
  const isVaranasi =
    city?.toLowerCase() === "varanasi" || slug?.toLowerCase().includes("varanasi");
  const isPrayagraj =
    city?.toLowerCase() === "prayagraj" || slug?.toLowerCase().includes("prayagraj");
  const isVindhyachal =
    city?.toLowerCase() === "vindhyachal" || slug?.toLowerCase().includes("vindhyachal");

  return (
    <>
    <section className="relative min-h-[80vh] overflow-hidden  lg:min-h-screen bg-stone-50 border-b border-slate-300">
      {/* Decorative Background */}
      {/* <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-64 w-64 rounded-full bg-slate-100/80 blur-2xl" />
      </div> */}

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl items-center px-4 py-12 sm:px-6 lg:min-h-screen ">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <div className="max-w-3xl">
            {/* Accent line */}
            <div className="mb-6 h-1 w-12 rounded-full bg-gold" />

            {/* Service Highlights */}
            <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-gold">
              24/7 Outstation &amp; Local Cab Service • GST Billing Available
            </p>

            {/* Main Heading */}
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
              {page.title.replace(` ${page.city}`, "")}{" "}
              <span className="text-gold">{page.city}</span>

            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
              {page.description ||
                "Book reliable and comfortable taxis in Ayodhya for local travel, sightseeing, airport transfers and outstation journeys with professional drivers and transparent fares."}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#vehicle-fleet"
                className="rounded-full bg-gold px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-gold/25 transition-all hover:shadow-xl hover:shadow-gold/30 hover:brightness-110 sm:px-8 sm:py-4"
              >
                Book a Taxi
              </Link>

              <a
                href="tel:+918726124680"
                className="rounded-full border-2 border-slate-900 px-7 py-3.5 text-center text-sm font-bold text-slate-900 transition-all hover:bg-slate-900 hover:text-white hover:shadow-lg sm:px-8 sm:py-4"
              >
                Call to Book
              </a>
            </div>
          </div>

          {/* RIGHT SIDE - Booking Form */}
          <UniversalSeoBookingForm
            page={{
              slug: slug,
              city: city,
              service: "taxi",
              title: title,
              description: description,
              intro: intro,
              highlights: highlights,
              popularTrips: popularTrips,
            }}
          />
        </div>
      </div>
      </section>
      {/* 2 & 3. Route Overview (Distance, estimated travel time) & Route Map (Actual route and important highways) */}
      <ServiceOverviewAndMap city={city} mode="taxi" />

      {/* 4. Fare Calculator: Vehicle-wise route-specific starting fares */}
      {/* <ServiceFareCalculator city={city} mode="taxi" /> */}

      {/* 8. Cab Options: Sedan, SUV, Innova, Tempo Traveller */}
      <VehicleFleet />

      {/* 5 & 6. Popular Destinations (Destination ke aas-paas ke locations) & Major Stops (Highway stops, food breaks) */}
      <ServiceDestinationsAndStops city={city} mode="taxi" />

      {/* 7. Route Details: Toll, expressway, road conditions */}
      <ServiceRouteDetails city={city} mode="taxi" />

      

      {/* 9 & 10. Travel Purposes (Airport, office, family, business) & Nearby Pickup Areas (Localities) */}
      <ServicePurposesAndPickups city={city} mode="taxi" />

      {/* 11. FAQs: Route/city-specific questions and answers */}
      <TaxiFAQ cityName={city} />

      {/* 12. Booking Information: Cancellation, waiting, luggage, booking process */}
      <ServiceBookingInfo city={city} mode="taxi" />

      {/* Supporting Sections */}
      <OurServices />
      {!isAyodhya && !isLucknow && !isVaranasi && !isPrayagraj && popularRoutes.length > 0 && (
        <PopularRoutes
          routes={popularRoutes}
          from={popularRoutes[0].from}
          to="popular destinations"
          pagetype="taxi"
        />
      )}
      {isAyodhya && <AyodhyaRoutesSection />}
      {isLucknow && <LucknowRoutesSection />}
      {isVaranasi && <VaranasiRoutesSection />}
      {isPrayagraj && <PrayagrajRoutesSection />}
      {isVindhyachal && <VindhyachalRoutesSection />}
      <HowToBookIt />
      <SafetyFeatures />
      <Testimonials />
      <WhyChooseUs />
      {/* <TaxiFaq city={city} /> */}
    </>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-xl border border-slate-200 bg-white p-4 font-medium text-slate-700 shadow-sm"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
