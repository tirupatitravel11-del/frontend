import { SITE_CONFIG } from "@/app/constants/siteConfig";
import { VEHICLES } from "@/app/lib/api/route-data/vehicles";
import { calculateFare } from "@/app/lib/api/route-data/route-generator";

type FareItem = {
  vehicleId: string;
  vehicleName: string;
  oneWayPrice: number;
  roundTripPrice: number;
};

type OneWayCab = {
  name: string;
  models: string;
  seats: number;
  bags: number;
  fare: number;
  extraKm: number;
  popular?: boolean;
};

interface OneWayFareTableProps {
  from?: string;
  to?: string;
  fares?: FareItem[];
}

const FEATURED_CATEGORIES = [
  { slug: "dzire", name: "Sedan (Swift Dzire)", models: "Swift Dzire, Etios, Amaze", popular: true },
  { slug: "ertiga", name: "SUV (Ertiga)", models: "Maruti Ertiga, Kia Carens" },
  { slug: "innova-crysta", name: "Premium SUV", models: "Toyota Innova Crysta" },
  { slug: "tempo-traveller", name: "Tempo Traveller", models: "Force 12-Seater" },
];

export default function OneWayFareTable({
  from = "Pickup City",
  to = "Destination",
  fares = [],
}: OneWayFareTableProps) {
  const rows: OneWayCab[] = FEATURED_CATEGORIES.map((cat) => {
    const vehicle = VEHICLES.find((v) => v.slug === cat.slug) ?? VEHICLES[0];
    const matchedFare = fares.find((f) => f.vehicleId === vehicle.slug);
    return {
      name: cat.name,
      models: cat.models,
      seats: vehicle.passengerCapacity,
      bags: vehicle.luggageCapacity,
      fare: matchedFare?.oneWayPrice ?? calculateFare(100, vehicle.perKm).oneWayFare,
      extraKm: vehicle.perKm,
      popular: cat.popular,
    };
  });

  const phoneNumber = SITE_CONFIG.phoneDisplay;
  void phoneNumber;

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* ===== Header ===== */}
        <div className="mb-10 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">
            One-Way Fares
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {from} to {to} One-Way Taxi Fares
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Fixed one-way pricing for every cab type. The fare below is all you
            pay — the driver&apos;s return journey is on us.
          </p>
        </div>

        {/* ===== Fare Table ===== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">
                One-way taxi fares from {from} to {to} by cab type
              </caption>

              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest">
                    Cab Type
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest">
                    Capacity
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest">
                    One-Way Fare
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest">
                    Extra /km
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest">
                    Return Charge
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {rows.map((cab) => (
                  <tr
                    key={cab.name}
                    className={
                      cab.popular
                        ? "bg-gold/5"
                        : "transition-colors hover:bg-slate-50"
                    }
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {cab.name}
                          </p>
                          <p className="text-xs text-slate-500">{cab.models}</p>
                        </div>

                        {cab.popular && (
                          <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                            Most Booked
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-5 text-slate-600">
                      {cab.seats} Seats • {cab.bags} Bags
                    </td>

                    <td className="px-6 py-5 text-lg font-bold text-slate-900">
                      ₹{cab.fare.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-5 text-slate-600">
                      ₹{cab.extraKm}/km
                    </td>

                    <td className="px-6 py-5">
                      <span className="text-lg font-bold text-gold">₹0</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== Included Strip ===== */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2">
            <span className="font-bold text-gold">✓</span> Fuel &amp; driver
            included
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="font-bold text-gold">✓</span> AC in all cabs
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="font-bold text-gold">✓</span> Doorstep pickup
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="font-bold text-slate-400">•</span> Tolls &amp;
            parking extra (at actuals)
          </span>
        </div>
      </div>
    </section>
  );
}
