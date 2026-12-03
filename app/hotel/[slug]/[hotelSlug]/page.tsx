"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

import {
  Star,
  MapPin,
  CheckCircle,
  Utensils,
  Car,
  Wifi,
  Coffee,
} from "lucide-react";

// import HotelRooms from "@/app/components/Hotels/HotelRooms"; // Kept commented as in original
import { featuredHotels, moreHotels } from "@/app/constants/hotels";
import { hotels as curatedCityHotels } from "@/app/constants/hotelsdetails";

interface Room {
  roomName: string;
  price: number;
}

interface Hotel {
  _id: string;
  name: string;
  slug: string;
  city: string;
  address: string;
  description: string;
  amenities: string[];
  images: string[];
  starRating: number;
  priceFrom: number;
  priceTo: number;
  rooms: Room[];
}

const fallbackAmenities = [
  "Free WiFi",
  "Restaurant",
  "Breakfast",
  "Parking",
  "Room Service",
  "Airport Transfer",
  "Swimming Pool",
  "Spa",
];

const WHATSAPP_NUMBER = "918726124680";

function createFallbackHotel(citySlug: string, hotelSlug: string): Hotel {
  const curatedMatch = curatedCityHotels.find(
    (item) => item.city === citySlug && item.slug === hotelSlug,
  );
  const moreMatch = moreHotels.find(
    (item) => item.city === citySlug && item.slug === hotelSlug,
  );
  const featuredHotel = featuredHotels.find(
    (item) => item.city === citySlug && item.slug === hotelSlug,
  );

  const matched = curatedMatch || moreMatch || featuredHotel;
  const formattedCity = `${citySlug.charAt(0).toUpperCase()}${citySlug.slice(1)}`;
  const name =
    matched?.name ||
    hotelSlug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  return {
    _id: `static-${citySlug}-${hotelSlug}`,
    name,
    slug: hotelSlug,
    city: citySlug,
    address: matched?.location || `${formattedCity}, India`,
    description:
      curatedMatch?.description ||
      `${name} offers a comfortable stay in ${matched?.location || formattedCity}, with convenient access to local attractions, clean rooms, and essential guest facilities.`,
    amenities:
      curatedMatch?.amenities || moreMatch?.amenities || [],
    images: matched?.image ? [matched.image] : ["/hotels/hotelroom1.jpg"],
    starRating: matched?.rating || 4,
    priceFrom: matched?.price || 3999,
    priceTo: matched?.price || 3999,
    rooms: [],
  };
}

export default function HotelDetailsPage() {
  const params = useParams();

  const citySlug = String(params?.slug || "").toLowerCase();
  const hotelSlug = String(params?.hotelSlug || "").toLowerCase();

  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  useEffect(() => {
    if (!citySlug || !hotelSlug) return;

    let active = true;

    const fetchHotel = async () => {
      try {
        const response = await axios.get(
          `${process.env.apiUrl}/api/hotel/${citySlug}`,
          {
            withCredentials: true,
            validateStatus: (status) =>
              (status >= 200 && status < 300) || status === 404,
          },
        );

        if (!active) return;

        if (response.status === 404 || !response.data?.success) {
          setHotel(createFallbackHotel(citySlug, hotelSlug));
          return;
        }

        const hotels: Hotel[] = response.data?.hotels || [];

        const foundHotel = hotels.find(
          (item) => item.slug?.toLowerCase() === hotelSlug,
        );

        setHotel(foundHotel || createFallbackHotel(citySlug, hotelSlug));
      } catch (error) {
        if (!active) return;
        console.warn("Hotel lookup fallback used:", error);
        setHotel(createFallbackHotel(citySlug, hotelSlug));
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchHotel();

    return () => {
      active = false;
    };
  }, [citySlug, hotelSlug]);

  // -------------------------
  // LOADING
  // -------------------------

  if (loading) {
    return (
      <main className="min-h-screen bg-stone-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-lg font-semibold text-stone-700">
            Loading hotel...
          </p>
        </div>
      </main>
    );
  }

  // -------------------------
  // HOTEL NOT FOUND
  // -------------------------

  if (!hotel) {
    return (
      <main className="min-h-screen bg-stone-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-3xl font-bold text-stone-900">Hotel Not Found</h1>

          <p className="mt-2 text-stone-500">
            The hotel you are looking for does not exist.
          </p>
        </div>
      </main>
    );
  }

  // -------------------------
  // AMENITIES
  // -------------------------

  const allAmenities = Array.from(
    new Set([...(hotel.amenities || []), ...fallbackAmenities]),
  );

  const hasMoreAmenities = allAmenities.length > 4;

  const visibleAmenities = showAllAmenities
    ? allAmenities
    : allAmenities.slice(0, 4);

  const handleBookNow = () => {
    const message = `Hi, I want to book a room at ${hotel?.name || "this hotel"} in ${hotel?.address || citySlug}. Please share availability and pricing.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  // -------------------------
  // IMAGE
  // -------------------------

  const hotelImage =
    hotel.images?.length > 0
      ? hotel.images[0]
      : "/hotels/hotelroom1.jpg";

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-7xl">
        {/* ================= HEADER ================= */}

        <div className="border-x border-stone-200 bg-white px-5 py-5">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-stone-900">
                {hotel.name}
              </h1>

              <div className="flex">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={15}
                    className={
                      index < Math.round(hotel.starRating)
                        ? "fill-gold text-gold"
                        : "fill-stone-200 text-stone-200"
                    }
                  />
                ))}
              </div>
            </div>

            <div className="mt-2 flex items-center gap-2 text-sm text-stone-500">
              <MapPin size={16} className="text-gold" />

              {hotel.address}
            </div>
          </div>
        </div>

        {/* ================= MAIN HOTEL AREA ================= */}

        <div className="border-x border-stone-200 bg-white px-5 pb-5">
          {/* MAIN IMAGE */}

          <div className="relative h-[300px] overflow-hidden rounded-xl lg:h-[380px]">
            <img
              src={hotelImage}
              alt={hotel.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* ================= CONTENT + BOOKING ================= */}

          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_340px]">
            {/* ================= LEFT ================= */}

            <div>
              {/* ABOUT */}

              <section>
                <h2 className="text-lg font-bold text-stone-900">
                  About Property
                </h2>

                <p className="mt-2 max-w-4xl text-sm leading-6 text-stone-600">
                  {hotel.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="rounded-md border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                    🏨 Property Highlights
                  </button>

                  <button className="rounded-md border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                    🏃 Activities & Nearby Attractions
                  </button>
                </div>
              </section>

              {/* AMENITIES */}

              <div className="mt-4">
                <div
                  className={`flex flex-wrap gap-x-8 gap-y-4 ${
                    showAllAmenities ? "max-h-48 overflow-y-auto pr-2" : ""
                  }`}
                >
                  {visibleAmenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-sm text-stone-600"
                    >
                      <CheckCircle
                        size={17}
                        className="shrink-0 text-green-600"
                      />

                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>

                {hasMoreAmenities && (
                  <button
                    type="button"
                    aria-expanded={showAllAmenities}
                    onClick={() => setShowAllAmenities((prev) => !prev)}
                    className="mt-5 font-semibold text-blue-600 hover:underline"
                  >
                    {showAllAmenities ? "Show Less" : "More Details"}
                  </button>
                )}
              </div>

              {/* EXTRA AMENITIES */}

              <section className="mt-7">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <Wifi size={18} className="text-blue-500" />
                    Free WiFi
                  </div>

                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <Utensils size={18} className="text-blue-500" />
                    Restaurant
                  </div>

                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <Coffee size={18} className="text-blue-500" />
                    Breakfast
                  </div>

                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <Car size={18} className="text-blue-500" />
                    Parking
                  </div>
                </div>
              </section>

              {/* LOCATION */}

              <section className="mt-8 border-t border-stone-200 pt-6">
                <h2 className="text-lg font-bold text-stone-900">Location</h2>

                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="mt-1 text-gold" size={20} />

                  <div>
                    <p className="font-semibold text-stone-800">
                      {hotel.address}
                    </p>

                    <p className="mt-1 text-sm text-stone-500">
                      Convenient location with easy access to nearby attractions
                      and transportation.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* ================= RIGHT BOOKING CARD ================= */}

            <aside>
              <div className="sticky top-5 rounded-xl bg-white p-6 shadow-sm">
                <div className="mt-2">
                  <p className="text-sm text-stone-500">Starting from</p>

                  <p className="mt-1 text-3xl font-bold text-stone-900">
                    ₹{hotel.priceFrom.toLocaleString()}
                  </p>

                  <p className="mt-1 text-sm text-stone-500">Per Night</p>
                </div>

                <button
                  type="button"
                  onClick={handleBookNow}
                  className="mt-6 w-full rounded-lg bg-gold px-5 py-3 font-bold text-white transition hover:bg-[#c88912]"
                >
                  Book Now
                </button>

                <p className="mt-4 text-center text-xs text-stone-500">
                  Free cancellation available
                </p>
              </div>
            </aside>
          </div>

          {/* ================= ROOMS ================= */}

          {/* <div className="mt-8">
            <HotelRooms
              rooms={hotel.rooms || []}
              onRoomSelect={handleRoomSelect}
            />
          </div> */}
        </div>
      </div>
    </main>
  );
}
