export type VehiclePricing = {
  price: string;
  offer: string;
  cta: string;
};

export const vehiclePricing: Record<string, VehiclePricing> = {
  taxi: { price: "from ₹11/km", offer: "10% Off", cta: "Book Now" },
  "tempo-traveller": {
    price: "from ₹21/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  "airport-taxi": {
    price: "from ₹1,099/trip",
    offer: "10% Off",
    cta: "Book Now",
  },
  "urbania-rental": {
    price: "from ₹32/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  urbania: {
    price: "from ₹32/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  "innova-crysta": {
    price: "from ₹18/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  suv: { price: "from ₹15/km", offer: "10% Off", cta: "Book Now" },
  sedan: { price: "from ₹11/km", offer: "10% Off", cta: "Book Now" },
  ertiga: { price: "from ₹15/km", offer: "10% Off", cta: "Book Now" },
  dzire: { price: "from ₹12/km", offer: "10% Off", cta: "Book Now" },
  amaze: { price: "from ₹13/km", offer: "10% Off", cta: "Book Now" },
  etios: { price: "from ₹14/km", offer: "10% Off", cta: "Book Now" },
  "luxury-tempo-traveller": {
    price: "from ₹24/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  "12-seater-tempo-traveller": {
    price: "from ₹22/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  "16-seater-tempo-traveller": {
    price: "from ₹25/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  "20-seater-tempo-traveller": {
    price: "from ₹27/km",
    offer: "10% Off",
    cta: "Book Now",
  },
  "24-seater-tempo-traveller": {
    price: "from ₹29/km",
    offer: "10% Off",
    cta: "Book Now",
  },
};

export const defaultVehiclePricing = vehiclePricing.taxi;
