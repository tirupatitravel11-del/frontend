export interface AyodhyaAttraction {
  name: string;
  category: string;
  distanceFromRamMandir: string;
  timings: string;
  description: string;
}

export const AYODHYA_ATTRACTIONS: AyodhyaAttraction[] = [
  {
    name: "Shri Ram Janmabhoomi Mandir",
    category: "Primary Pilgrimage Shrine",
    distanceFromRamMandir: "0 km (Ayodhya Dham Center)",
    timings: "7:00 AM – 11:30 AM, 2:00 PM – 9:30 PM",
    description:
      "The grand Nagara-style sandstone temple marking the birthplace of Bhagwan Shri Ram. Visitors enter via Ram Path and Sugreev Kila corridor; mobile phones and bags must be stored at temple lockers.",
  },
  {
    name: "Hanuman Garhi Temple",
    category: "Ancient Hilltop Shrine",
    distanceFromRamMandir: "800 m",
    timings: "5:00 AM – 10:00 PM",
    description:
      "A 10th-century fortress-like temple atop a 76-step climb dedicated to Lord Hanuman. Traditionally visited before Ram Janmabhoomi darshan, offering panoramic views over Ayodhya town.",
  },
  {
    name: "Kanak Bhavan",
    category: "Palace Temple",
    distanceFromRamMandir: "650 m",
    timings: "8:00 AM – 11:30 AM, 4:30 PM – 9:00 PM",
    description:
      "Reconstructed in 1891 in Bundela palace architecture with an open courtyard, Kanak Bhavan houses gold-crowned idols of Shri Ram and Mata Sita, believed to have been gifted to Sita Devi by Queen Kaikeyi.",
  },
  {
    name: "Ram Ki Paidi & Saryu Ghat",
    category: "Sacred Riverfront & Evening Aarti",
    distanceFromRamMandir: "2.2 km",
    timings: "Open 24 hrs • Saryu Aarti: 6:30 PM daily",
    description:
      "A serene series of stepped bathing ghats along the Saryu River where pilgrims take a holy dip before temple darshan and gather every evening for lamps, chants, and synchronized Saryu Aarti.",
  },
  {
    name: "Dashrath Mahal",
    category: "Royal Heritage Courtyard",
    distanceFromRamMandir: "550 m",
    timings: "8:00 AM – 12:00 PM, 4:00 PM – 9:00 PM",
    description:
      "A colourful royal courtyard shrine believed to stand on King Dashrath's palace grounds, featuring frescoes, bhajan recitals, and peaceful sandstone archways just off the main temple bazaar.",
  },
  {
    name: "Nageshwar Nath Temple",
    category: "Ancient Shiva Shrine",
    distanceFromRamMandir: "2.1 km (adjacent to Ram Ki Paidi)",
    timings: "5:00 AM – 9:00 PM",
    description:
      "Established according to tradition by Kush, son of Bhagwan Ram, this centuries-old Lord Shiva temple sits right beside Ram Ki Paidi and draws huge crowds on Mahashivratri and Shravan Mondays.",
  },
  {
    name: "Guptar Ghat",
    category: "Peaceful Riverfront Ghat",
    distanceFromRamMandir: "10 km (Cantt side)",
    timings: "5:00 AM – 8:00 PM",
    description:
      "A quiet, tree-lined ghat on the banks of the Saryu where Shri Ram is believed to have taken Jal Samadhi. Surrounded by historic temples including Chakrahari and Raja Mandir, ideal for unhurried sunset visits.",
  },
  {
    name: "Surya Kund (Darshan Nagar)",
    category: "Heritage Tank & Light Show",
    distanceFromRamMandir: "6.5 km",
    timings: "9:00 AM – 8:30 PM",
    description:
      "A restored sacred water tank dedicated to the Sun God with landscaped gardens, stone ghats, and an evening cultural laser-and-fountain show celebrating Ayodhya's heritage.",
  },
];

export interface RouteDetails {
  highway: string;
  highwayDescription: string;
  roadCondition: string;
  tollInfo: string;
  tollEstimate: string;
  intermediateTowns: string[];
  majorStops: string[];
  popularDestinations: string[];
  pickupLocalities: string[];
  travelPurposes: string[];
  travelTimes: {
    trafficType: string;
    duration: string;
    description: string;
  }[];
  bookingInfo: {
    cancellation: string;
    waiting: string;
    luggage: string;
    bookingProcess: string;
  };
}

export interface CityDetails {
  destinations: string[];
  stops: string[];
  highways: string[];
  highwayDescription: string;
  pickupAreas: string[];
  distanceOverview: {
    distanceRange: string;
    durationRange: string;
    type: string;
  };
  roadCondition: string;
  tollInfo: string;
  travelPurposes: string[];
  bookingInfo: {
    cancellation: string;
    waiting: string;
    luggage: string;
    bookingProcess: string;
  };
}

// City Specific Database
const CITY_DESTINATIONS_DATA: Record<string, string[]> = {
  ayodhya: [
    "Shri Ram Janmabhoomi Mandir",
    "Hanuman Garhi Temple",
    "Kanak Bhavan",
    "Saryu Ghat (Evening Aarti)",
    "Guptar Ghat & Military Mandir",
    "Dashrath Mahal",
    "Nageshwar Nath Temple",
    "Surya Kund & Bharat Kund",
  ],
  varanasi: [
    "Kashi Vishwanath Temple Corridor",
    "Dashashwamedh Ghat (Ganga Aarti)",
    "Assi Ghat & Subah-e-Banaras",
    "Sarnath Stupa & Deer Park",
    "BHU Vishwanath Temple",
    "Manikarnika & Harishchandra Ghat",
    "Ramnagar Fort & Museum",
    "Sankat Mochan Hanuman Temple",
  ],
  lucknow: [
    "Bara Imambara & Bhool Bhulaiya",
    "Chota Imambara & Clock Tower",
    "Rumi Darwaza",
    "Hazratganj Heritage Market",
    "Ambedkar Memorial Park",
    "British Residency",
    "Janeshwar Mishra Park",
    "Lucknow Zoo",
  ],
  prayagraj: [
    "Triveni Sangam (Ganga-Yamuna-Saraswati)",
    "Bade Hanuman Ji (Shayan Mudra Mandir)",
    "Anand Bhavan & Swaraj Bhavan",
    "Allahabad Fort & Akshayavat",
    "Alopi Devi Shaktipeeth",
    "Chandra Shekhar Azad Park",
    "Khusro Bagh",
  ],
  gaya: [
    "Mahabodhi Temple (UNESCO World Heritage)",
    "Vishnupad Temple (Pind Daan)",
    "Sacred Bodhi Tree",
    "Great Buddha Statue (80 Feet)",
    "Dungeshwari Cave Temples",
    "Pretshila & Mangla Gauri Hills",
    "Royal Bhutan & Thai Monastery",
  ],
  vindhyachal: [
    "Maa Vindhyavasini Temple (Shaktipeeth)",
    "Kali Khoh Temple",
    "Ashtabhuja Devi Temple",
    "Sita Kund & Shiva Lingam",
    "Rameshwar Mahadev Mandir",
    "Chunar Fort & Ganga View",
  ],
  agra: [
    "Taj Mahal (Wonder of the World)",
    "Agra Fort (Red Fort)",
    "Fatehpur Sikri & Buland Darwaza",
    "Mehtab Bagh Sunset Point",
    "Itmad-ud-Daulah (Baby Taj)",
    "Sikandra (Akbar's Tomb)",
  ],
  delhi: [
    "India Gate & Kartavya Path",
    "Red Fort (Lal Qila)",
    "Qutub Minar Complex",
    "Akshardham Temple",
    "Lotus Temple (Bahá'í House)",
    "Gurudwara Bangla Sahib",
    "Connaught Place (CP)",
  ],
  noida: [
    "Akshardham Corridor",
    "DLF Mall of India & Sector 18",
    "Okhla Bird Sanctuary",
    "Worlds of Wonder (WOW)",
    "Advant Navis Business Park",
    "Grand Venice Mall Greater Noida",
  ],
  mathura: [
    "Shri Krishna Janmabhoomi Temple",
    "Dwarkadhish Temple",
    "Vishram Ghat (Yamuna Aarti)",
    "Govardhan Parikrama Marg",
    "Gita Mandir",
    "Mathura Museum",
  ],
  vrindavan: [
    "Banke Bihari Temple",
    "Prem Mandir (Illuminated Temple)",
    "ISKCON Temple Vrindavan",
    "Radha Raman Temple",
    "Nidhivan Sacred Grove",
    "Priya Kant Ju Temple",
  ],
  haridwar: [
    "Har Ki Pauri (Ganga Aarti)",
    "Mansa Devi Temple (Ropeway)",
    "Chandi Devi Temple",
    "Bharat Mata Mandir",
    "Shanti Kunj Ashram",
    "Daksha Mahadev Temple",
  ],
  rishikesh: [
    "Ram Jhula & Laxman Jhula",
    "Triveni Ghat Evening Aarti",
    "Parmarth Niketan Ashram",
    "Beatles Ashram (Chaurasi Kutia)",
    "Shivpuri River Rafting Point",
    "Neelkanth Mahadev Temple",
  ],
  jaipur: [
    "Hawa Mahal (Palace of Winds)",
    "Amer Fort (Amber Palace)",
    "City Palace & Mubarak Mahal",
    "Jantar Mantar Observatory",
    "Nahargarh Fort Sunset Point",
    "Jal Mahal (Water Palace)",
  ],
  gorakhpur: [
    "Gorakhnath Temple (Main Math)",
    "Ramgarh Taal & Marine Drive",
    "Gita Press Headquarter & Museum",
    "Kushmi Forest & Zoo",
    "Railway Museum Gorakhpur",
  ],
  patna: [
    "Takht Sri Patna Sahib Gurudwara",
    "Bihar Museum & Heritage Gallery",
    "Golghar Historical Granary",
    "Patna Planetarium",
    "Ganga Marine Drive (JP Ganga Path)",
  ],
};

const CITY_PICKUP_AREAS_DATA: Record<string, string[]> = {
  ayodhya: [
    "Ayodhya Dham Railway Station",
    "Ayodhya Cantt (Faizabad Junction)",
    "Maharishi Valmiki International Airport (AYJ)",
    "Ram Path & Tedhi Bazar",
    "Naya Ghat & Saryu Riverside",
    "Civil Lines & Hotel Hubs",
    "Bypass Road & Highway Crossings",
  ],
  varanasi: [
    "Lal Bahadur Shastri Airport (VNS - Babatpur)",
    "Varanasi Junction (Varanasi Cantt)",
    "Banaras Railway Station (Manduadih)",
    "Godowlia & Dashashwamedh Area",
    "Assi Ghat & Lanka (BHU)",
    "Sigra & Maldahiya Hotels",
    "Pandeypur, Shivpur & Cantonment",
  ],
  lucknow: [
    "Chaudhary Charan Singh Airport (LKO - Amausi)",
    "Charbagh Railway Station & Junction",
    "Gomti Nagar & Gomti Nagar Extension",
    "Hazratganj & Central Commercial Zone",
    "Alambagh Bus Terminal & Metro Hub",
    "Indira Nagar & Munshi Pulia",
    "Aliganj, Mahanagar & Shaheed Path",
  ],
  prayagraj: [
    "Prayagraj Airport (IXD - Bamrauli)",
    "Prayagraj Junction & City Station",
    "Civil Lines Commercial & Hotel District",
    "George Town & Tagore Town",
    "Katra & University Area",
    "Naini & Sangam Approach Localities",
  ],
  gaya: [
    "Gaya International Airport (GAY)",
    "Gaya Junction Railway Station",
    "Bodh Gaya Temple Precinct & Monasteries",
    "Station Road & Golghar Area",
    "Civil Lines Gaya",
  ],
  vindhyachal: [
    "Vindhyachal Railway Station",
    "Mirzapur Cantt / Mirzapur Railway Station",
    "Maa Vindhyavasini Temple Complex",
    "Shastri Bridge & Civil Lines Mirzapur",
    "Ganga Ghat Road & Pilgrim Dharamshalas",
  ],
  agra: [
    "Agra Cantt Railway Station",
    "Agra Fort Station & Raja Ki Mandi",
    "Fatehabad Road (Luxury Hotel Corridor)",
    "Sanjay Place Commercial Hub",
    "Dayalbagh & Kamla Nagar",
    "Kheria Airport Area",
  ],
  delhi: [
    "Indira Gandhi International Airport (T1, T2, T3)",
    "New Delhi Railway Station (Paharganj / Ajmeri Gate)",
    "Old Delhi & Hazrat Nizamuddin Railway Station",
    "Anand Vihar ISBT & Railway Terminal",
    "Connaught Place, South Extension & Karol Bagh",
    "Dwarka, Rohini, Saket & Vasant Kunj",
  ],
  noida: [
    "Sector 18, 16 & Atta Market Hub",
    "Sector 62, 63 & IT/Commercial Parks",
    "Sector 137, 76, 78 & Expressway High-rises",
    "Greater Noida Pari Chowk & Knowledge Park",
    "Noida Electronic City & DND Corridor",
  ],
  mathura: [
    "Mathura Junction Railway Station",
    "Mathura Cantt & Dhauli Pyau",
    "Krishna Janmabhoomi Complex",
    "Highway Plaza & Govardhan Chauraha",
  ],
  vrindavan: [
    "Chhatikara Road & Bhaktivedanta Marg",
    "Prem Mandir & ISKCON Temple Zone",
    "Raman Reti & VIP Marg",
    "Vrindavan Railway Station Area",
  ],
  haridwar: [
    "Haridwar Railway Station & Bus Terminal",
    "Har Ki Pauri & Bada Bazar",
    "Ranipur More & Shivalik Nagar",
    "Jwalapur & Kankhal",
  ],
  rishikesh: [
    "Rishikesh Railway Station (Yog Nagari)",
    "Tapovan & Lakshman Jhula Chowk",
    "Ram Jhula & Swargashram Road",
    "AIIMS Rishikesh & Dehradun Highway",
  ],
  jaipur: [
    "Jaipur International Airport (JAI)",
    "Jaipur Junction & Gandhinagar Railway Station",
    "Sindhi Camp Central Bus Stand",
    "Vaishali Nagar, Malviya Nagar & C-Scheme",
    "Tonk Road & Mansarovar Hub",
  ],
  gorakhpur: [
    "Mahayogi Gorakhnath Airport (GOP)",
    "Gorakhpur Junction Railway Station",
    "Golghar Commercial District",
    "Medical College Road & Asuran",
    "Mohaddipur & Tara Mandal (Ramgarh Taal)",
  ],
  patna: [
    "Jay Prakash Narayan Airport (PAT)",
    "Patna Junction & Rajendra Nagar Terminal",
    "Boring Road, Fraser Road & Dak Bungalow",
    "Kankarbagh, Bailey Road & Exhibition Road",
    "Patna City (Gurudwara Zone)",
  ],
};

const HIGHWAY_ROUTE_MAPPING: Record<
  string,
  {
    highway: string;
    description: string;
    stops: string[];
    towns: string[];
    roadCondition: string;
    tollInfo: string;
    tollEstimate: string;
  }
> = {
  "lucknow-ayodhya": {
    highway: "NH-27 (Lucknow–Ayodhya 4-Lane National Highway)",
    description:
      "Travel smoothly along 4-lane NH-27 from Lucknow via Safedabad, Barabanki Bypass, Ramsanehi Ghat, and Rudauli into Ayodhya Dham via Ronahi.",
    towns: ["Safedabad", "Barabanki", "Ramsanehi Ghat", "Rudauli", "Ronahi"],
    stops: [
      "Barabanki Bypass Food Mall",
      "Ramsanehi Ghat Midway Plaza (Tea & Snacks)",
      "Rudauli Highway Fuel & Restroom Stop",
      "Ronahi Toll Plaza Refreshment Point",
    ],
    roadCondition:
      "Excellent 4-lane divided asphalt highway with flyovers bypassing town traffic.",
    tollInfo:
      "2 Fastag plazas (Ahmedpur / Barabanki & Ronahi), approx. ₹140–₹210 one way for private/yellow-board cars (billed at actuals).",
    tollEstimate: "₹140–₹210 (Fastag)",
  },
  "ayodhya-lucknow": {
    highway: "NH-27 (Ayodhya–Lucknow 4-Lane National Highway)",
    description:
      "Direct return highway via Ronahi, Rudauli, Ramsanehi Ghat, and Barabanki into Lucknow via Chinhat or Shaheed Path (Airport road).",
    towns: ["Ronahi", "Rudauli", "Ramsanehi Ghat", "Barabanki", "Chinhat"],
    stops: [
      "Ronahi Toll Plaza Food Stop",
      "Ramsanehi Ghat Highway Dhaba",
      "Barabanki Midway Rest Area",
      "Chinhat / Shaheed Path Entry Point",
    ],
    roadCondition:
      "Well-lit 4-lane divided highway with smooth road surface and minimal city bottlenecks.",
    tollInfo:
      "2 Fastag toll plazas along NH-27, approx. ₹140–₹210 one way billed at actual receipts.",
    tollEstimate: "₹140–₹210 (Fastag)",
  },
  "varanasi-ayodhya": {
    highway: "NH-135A & Purvanchal Expressway Link (via Jaunpur–Akbarpur)",
    description:
      "Direct corridor from Varanasi Cantt/Babatpur through Jaunpur Bypass, Shahganj, and Akbarpur (Ambedkar Nagar), or via Sultanpur/Purvanchal Expressway.",
    towns: ["Babatpur", "Jaunpur", "Shahganj", "Akbarpur", "Goshainganj"],
    stops: [
      "Jaunpur Bypass Food Corner",
      "Shahganj Highway Tea & Fuel Stop",
      "Akbarpur (Ambedkar Nagar) Midway Dhaba",
      "Ayodhya Ring Road Refreshment Point",
    ],
    roadCondition:
      "Good 2-lane to 4-lane upgraded national highway and expressway feeder sections.",
    tollInfo:
      "Fastag plazas along NH-135A / Purvanchal exit, approx. ₹190–₹310 one way (billed at actuals).",
    tollEstimate: "₹190–₹310 (Fastag)",
  },
  "ayodhya-varanasi": {
    highway: "NH-135A & Purvanchal Expressway Link",
    description:
      "Smooth journey from Ayodhya through Goshainganj, Akbarpur, Shahganj, and Jaunpur entering Varanasi via Babatpur / Ring Road.",
    towns: ["Goshainganj", "Akbarpur", "Shahganj", "Jaunpur", "Babatpur"],
    stops: [
      "Akbarpur Highway Rest Stop",
      "Shahganj Tea & Refreshment Dhaba",
      "Jaunpur Bypass Midway Plaza",
      "Babatpur Airport / Ring Road Crossing",
    ],
    roadCondition:
      "Paved national highway with bypasses around Jaunpur and direct Ring Road entry into Varanasi.",
    tollInfo:
      "Fastag tolls approx. ₹190–₹310 one way depending on Purvanchal Expressway or NH-135A selection.",
    tollEstimate: "₹190–₹310 (Fastag)",
  },
  "prayagraj-ayodhya": {
    highway: "NH-330 (Prayagraj–Pratapgarh–Sultanpur–Ayodhya)",
    description:
      "Direct 4-lane/2-lane pilgrimage highway linking Prayagraj to Ayodhya via Soraon, Pratapgarh, Sultanpur, and Bikapur.",
    towns: ["Soraon", "Pratapgarh", "Sultanpur", "Kurebhar", "Bikapur"],
    stops: [
      "Pratapgarh Bypass Food Court",
      "Sultanpur Midway Dhaba & Tea Point",
      "Kurebhar Highway Fuel & Rest Stop",
      "Ayodhya Surya Kund Approach Plaza",
    ],
    roadCondition:
      "Well-paved corridor with bypass flyovers around Pratapgarh and Sultanpur.",
    tollInfo:
      "Fastag plazas on NH-330 totaling approx. ₹150–₹240 one way (billed at actuals).",
    tollEstimate: "₹150–₹240 (Fastag)",
  },
  "ayodhya-prayagraj": {
    highway: "NH-330 (Ayodhya–Sultanpur–Pratapgarh–Prayagraj)",
    description:
      "Pilgrim corridor from Ayodhya via Bikapur, Sultanpur, Pratapgarh, and Phaphamau into Prayagraj Sangam city.",
    towns: ["Bikapur", "Sultanpur", "Pratapgarh", "Soraon", "Phaphamau"],
    stops: [
      "Kurebhar Highway Rest Stop",
      "Sultanpur Family Restaurant",
      "Pratapgarh Bypass Dhaba",
      "Phaphamau Bridge Entry Plaza",
    ],
    roadCondition:
      "Smooth paved highway with newly widened approach lanes near Ayodhya and Prayagraj.",
    tollInfo:
      "Approx. ₹150–₹240 one way at NH-330 Fastag toll gates (actuals).",
    tollEstimate: "₹150–₹240 (Fastag)",
  },
  "gorakhpur-ayodhya": {
    highway: "NH-27 (Gorakhpur–Basti–Ayodhya 4-Lane Highway)",
    description:
      "Fast East-West 4-lane highway connecting Gorakhpur with Ayodhya via Sahjanwa, Khalilabad, Basti, and Harraiya.",
    towns: ["Sahjanwa", "Khalilabad", "Basti", "Harraiya", "Vikramjot"],
    stops: [
      "Khalilabad Highway Food Mall",
      "Basti Toll Plaza Rest Area",
      "Harraiya Midway Tea & Snacks Dhaba",
      "Chhawni Highway Stop",
    ],
    roadCondition:
      "Smooth 4-lane divided NH-27 with bypass flyovers at Khalilabad and Basti.",
    tollInfo:
      "Fastag tolls at Tendua (Gida) & Basti plazas, approx. ₹140–₹220 one way (actuals).",
    tollEstimate: "₹140–₹220 (Fastag)",
  },
  "ayodhya-gorakhpur": {
    highway: "NH-27 (Ayodhya–Basti–Gorakhpur 4-Lane Highway)",
    description:
      "Direct 4-lane NH-27 highway eastwards from Ayodhya across Saryu bridge through Harraiya, Basti, and Khalilabad into Gorakhpur.",
    towns: ["Vikramjot", "Harraiya", "Basti", "Khalilabad", "Sahjanwa"],
    stops: [
      "Harraiya Highway Tea Break",
      "Basti Bypass Food Court",
      "Khalilabad Rest Plaza",
    ],
    roadCondition:
      "Seamless 4-lane national highway ideal for 2.5–3.5 hr transfers.",
    tollInfo:
      "Approx. ₹140–₹220 one way at Basti & Khalilabad Fastag gates (actuals).",
    tollEstimate: "₹140–₹220 (Fastag)",
  },
  "kanpur-ayodhya": {
    highway: "NH-27 (via Unnao, Lucknow Outer/Shaheed Path & Barabanki)",
    description:
      "Connects Kanpur via Unnao bypass and Lucknow Shaheed Path onto the 4-lane NH-27 through Barabanki and Ramsanehi Ghat into Ayodhya.",
    towns: ["Unnao", "Banthra (Lucknow)", "Barabanki", "Ramsanehi Ghat", "Rudauli"],
    stops: [
      "Nawabganj (Unnao) Highway Food Stop",
      "Lucknow Shaheed Path Fuel & Refreshment Hub",
      "Barabanki Bypass Plaza",
      "Ramsanehi Ghat Midway Dhaba",
    ],
    roadCondition:
      "4-lane divided national highway and elevated ring road bypassing Lucknow congestion.",
    tollInfo:
      "3 Fastag plazas (Nawabganj, Ahmedpur, Ronahi), approx. ₹240–₹360 one way (actuals).",
    tollEstimate: "₹240–₹360 (Fastag)",
  },
  "ayodhya-kanpur": {
    highway: "NH-27 (via Barabanki, Lucknow Shaheed Path & Unnao)",
    description:
      "Smooth 4-lane corridor from Ayodhya via Barabanki and Lucknow Shaheed Path continuing onto NH-27 through Unnao into Kanpur.",
    towns: ["Rudauli", "Ramsanehi Ghat", "Barabanki", "Lucknow", "Unnao"],
    stops: [
      "Ramsanehi Ghat Food Court",
      "Barabanki Bypass Plaza",
      "Nawabganj Highway Stop",
    ],
    roadCondition:
      "High-speed 4-lane highway throughout with flyover connectivity around Lucknow.",
    tollInfo:
      "Approx. ₹240–₹360 one way across Fastag toll plazas (actuals).",
    tollEstimate: "₹240–₹360 (Fastag)",
  },
  "delhi-ayodhya": {
    highway: "Yamuna Expressway + Agra–Lucknow Expressway + NH-27",
    description:
      "Premier expressway route from Delhi NCR via Greater Noida, Jewar, Agra Ring Road, Etawah, Kannauj, Lucknow Outer Expressway, and NH-27 (Barabanki) to Ayodhya.",
    towns: ["Greater Noida", "Jewar", "Agra", "Etawah", "Kannauj", "Lucknow", "Barabanki"],
    stops: [
      "Jewar Toll Food Plaza (Yamuna Expy)",
      "Karhal / Saifai Midway Food Court (Agra–Lucknow Expy)",
      "Lucknow Outer Ring Road Fuel Stop",
      "Ramsanehi Ghat Tea Break (NH-27)",
    ],
    roadCondition:
      "6-lane access-controlled expressways for 80% of the trip followed by 4-lane NH-27.",
    tollInfo:
      "Expressway & NH Fastag tolls approx. ₹1,150–₹1,450 one way (billed at actuals).",
    tollEstimate: "₹1,150–₹1,450 (Fastag)",
  },
  "ayodhya-delhi": {
    highway: "NH-27 + Agra–Lucknow Expressway + Yamuna Expressway",
    description:
      "Fast overnight or day expressway corridor via Barabanki, Lucknow, Kannauj, Etawah, Agra bypass, and Yamuna Expressway into Delhi NCR.",
    towns: ["Barabanki", "Lucknow", "Kannauj", "Etawah", "Agra", "Jewar", "Noida"],
    stops: [
      "Barabanki Midway Plaza",
      "Agra–Lucknow Expressway Midway Food Court",
      "Mathura / Jewar Toll Food Mall",
    ],
    roadCondition:
      "Continuous multi-lane expressway and NH-27 divided highway with highway patrol booths.",
    tollInfo:
      "Approx. ₹1,150–₹1,450 one way across Expressway & NH Fastag gates (+ MCD tax if entering Delhi).",
    tollEstimate: "₹1,150–₹1,450 (Fastag)",
  },
  "agra-ayodhya": {
    highway: "Agra–Lucknow Expressway & NH-27",
    description:
      "Smooth 6-lane Agra–Lucknow Expressway past Shikohabad, Saifai, and Kannauj connecting to Lucknow Outer Ring Road and NH-27 to Ayodhya.",
    towns: ["Firozabad", "Saifai", "Kannauj", "Unnao", "Lucknow", "Barabanki"],
    stops: [
      "Kuberpur Expressway Entry Fuel Plaza",
      "Karhal Milestone Midway Food Court",
      "Bangarmau Rest Area",
      "Barabanki NH-27 Dhaba",
    ],
    roadCondition:
      "High-speed 6-lane access-controlled expressway plus 4-lane NH-27.",
    tollInfo:
      "Approx. ₹780–₹1,020 one way across Agra–Lucknow Expressway & NH-27 Fastag plazas (actuals).",
    tollEstimate: "₹780–₹1,020 (Fastag)",
  },
  "varanasi-prayagraj": {
    highway: "NH-19 (6-Lane Grand Trunk Road / Golden Quadrilateral)",
    description:
      "Fast 6-lane NH-19 highway running from Varanasi through Mirzamurad, Aurai, Gopiganj, and Handia across the Shastri Bridge into Prayagraj.",
    towns: ["Mirzamurad", "Kachhwa Road", "Aurai", "Gopiganj", "Handia"],
    stops: [
      "Mirzamurad Highway Dhaba",
      "Aurai Midway Food Plaza",
      "Gopiganj Refreshment Stop",
      "Handia Toll Rest Plaza",
    ],
    roadCondition:
      "Access-controlled 6-lane GT Road corridor with grade separators at all towns.",
    tollInfo:
      "2 Fastag plazas (Lalanagar & Handia), approx. ₹150–₹230 one way (actuals).",
    tollEstimate: "₹150–₹230 (Fastag)",
  },
  "prayagraj-varanasi": {
    highway: "NH-19 (6-Lane Grand Trunk Road)",
    description:
      "Rapid 6-lane transit from Prayagraj across Shastri Bridge through Handia, Gopiganj, Aurai, and Mirzamurad into Varanasi Ring Road.",
    towns: ["Jhunsi", "Handia", "Gopiganj", "Aurai", "Mirzamurad"],
    stops: [
      "Handia Expressway Plaza",
      "Aurai Food Court & Tea Junction",
      "Mirzamurad Highway Dhaba",
      "Rohania / Varanasi Ring Road Point",
    ],
    roadCondition:
      "Excellent 6-lane paved corridor with highway emergency lanes and fuel courts.",
    tollInfo:
      "Approx. ₹150–₹230 one way at Handia & Lalanagar Fastag gates (actuals).",
    tollEstimate: "₹150–₹230 (Fastag)",
  },
  "lucknow-varanasi": {
    highway: "Purvanchal Expressway & NH-731 (via Sultanpur–Jaunpur)",
    description:
      "Fast 6-lane Purvanchal Expressway link or NH-731 route via Haidargarh, Sultanpur, Jaunpur Bypass, and Babatpur into Varanasi.",
    towns: ["Haidargarh", "Sultanpur", "Badlapur", "Jaunpur", "Babatpur"],
    stops: [
      "Purvanchal Expy / Haidargarh Midway Food Plaza",
      "Sultanpur Bypass Restaurant",
      "Jaunpur Highway Rest Stop",
      "Babatpur Airport Crossing",
    ],
    roadCondition:
      "Smooth 6-lane Purvanchal Expressway followed by widened 4-lane NH approaches.",
    tollInfo:
      "Approx. ₹380–₹540 one way along Purvanchal Expressway / NH-731 Fastag gates (actuals).",
    tollEstimate: "₹380–₹540 (Fastag)",
  },
  "varanasi-lucknow": {
    highway: "NH-731 & Purvanchal Expressway (via Jaunpur–Sultanpur)",
    description:
      "Direct intercity highway via Babatpur, Jaunpur, Sultanpur, and Purvanchal Expressway corridor to Lucknow.",
    towns: ["Babatpur", "Jaunpur", "Sultanpur", "Haidargarh", "Goshainganj"],
    stops: [
      "Jaunpur Bypass Tea & Snacks",
      "Sultanpur Family Highway Plaza",
      "Purvanchal Expy Wayside Amenity",
    ],
    roadCondition:
      "4-lane NH-731 and 6-lane Purvanchal Expressway offer comfortable 5–6.5 hr transit.",
    tollInfo:
      "Approx. ₹380–₹540 one way across Fastag toll plazas (actuals).",
    tollEstimate: "₹380–₹540 (Fastag)",
  },
  "lucknow-prayagraj": {
    highway: "NH-30 / NH-24B (via Raebareli & Unchahar)",
    description:
      "Direct 4-lane national highway corridor from Lucknow southwards via Mohanlalganj, Bachhrawan, Raebareli, Unchahar, and Phaphamau to Prayagraj.",
    towns: ["Mohanlalganj", "Bachhrawan", "Raebareli", "Unchahar", "Phaphamau"],
    stops: [
      "Bachhrawan Highway Tea Stop",
      "Raebareli Bypass Family Dhaba",
      "Unchahar Fuel & Refreshment Point",
      "Nawabganj / Phaphamau Crossing",
    ],
    roadCondition:
      "Smooth 4-lane divided highway with town bypasses around Raebareli.",
    tollInfo:
      "Approx. ₹190–₹280 one way across NH-30 Fastag gates (actuals).",
    tollEstimate: "₹190–₹280 (Fastag)",
  },
  "prayagraj-lucknow": {
    highway: "NH-30 (via Unchahar & Raebareli)",
    description:
      "Straight NH-30 route north from Prayagraj via Phaphamau, Unchahar, Raebareli Bypass, and Mohanlalganj into Lucknow.",
    towns: ["Phaphamau", "Unchahar", "Raebareli", "Bachhrawan", "Mohanlalganj"],
    stops: [
      "Unchahar Highway Plaza",
      "Raebareli Bypass Food Court",
      "Bachhrawan Rest Stop",
    ],
    roadCondition:
      "Well-paved 4-lane national highway suitable for 4–5 hr direct cab transfers.",
    tollInfo:
      "Approx. ₹190–₹280 one way at Fastag booths (actuals).",
    tollEstimate: "₹190–₹280 (Fastag)",
  },
  "varanasi-gaya": {
    highway: "NH-19 (Grand Trunk Road / Golden Quadrilateral)",
    description:
      "Direct 6-lane NH-19 Buddhist & Hindu pilgrimage corridor via Mughalsarai, Chandauli, Mohania, Sasaram, Dehri-on-Sone, and Dobhi to Gaya / Bodh Gaya.",
    towns: ["Chandauli", "Mohania", "Sasaram", "Dehri-on-Sone", "Aurangabad", "Dobhi"],
    stops: [
      "Mohania Highway Food Mall",
      "Sasaram Grand Trunk Dhaba",
      "Dehri-on-Sone Rest Stop",
      "Dobhi Junction Tea & Snacks Break",
    ],
    roadCondition:
      "Broad 6-lane national highway spanning across UP and Bihar border.",
    tollInfo:
      "Approx. ₹290–₹420 one way across NH-19 Fastag plazas (+ Bihar commercial tax at actuals).",
    tollEstimate: "₹290–₹420 (Fastag)",
  },
  "varanasi-vindhyachal": {
    highway: "NH-19 & NH-35 / Mirzapur Highway (via Kachhwa / Aurai)",
    description:
      "Scenic 1.5–2 hr drive from Varanasi via Rajatalab, Kachhwa/Aurai, and Shastri Setu over the Ganga into Mirzapur and Vindhyachal Dham.",
    towns: ["Rajatalab", "Kachhwa", "Aurai", "Mirzapur"],
    stops: [
      "Rajatalab Tea & Snacks Corner",
      "Aurai Turning Midway Plaza",
      "Mirzapur Approach Fuel Stop",
    ],
    roadCondition:
      "Smooth 6-lane NH-19 section followed by paved 2/4-lane state & national highway.",
    tollInfo:
      "Approx. ₹80–₹130 one way Fastag toll on NH-19 (actuals).",
    tollEstimate: "₹80–₹130 (Fastag)",
  },
  "prayagraj-vindhyachal": {
    highway: "NH-35 (Mirzapur–Prayagraj Highway via Meja Road)",
    description:
      "Direct corridor south-east from Prayagraj across Naini Bridge through Karma, Meja Road, and Manda into Vindhyachal.",
    towns: ["Naini", "Karma", "Meja Road", "Manda Road"],
    stops: [
      "Naini Industrial Area Tea Break",
      "Meja Road Highway Dhaba",
      "Vindhyachal Bypass Parking Approach",
    ],
    roadCondition:
      "Paved 2-lane/4-lane highway with light to moderate semi-urban traffic.",
    tollInfo:
      "Minimal highway toll (approx. ₹0–₹90 one way depending on toll gate).",
    tollEstimate: "₹0–₹90 (Fastag)",
  },
  "noida-delhi": {
    highway: "DND Flyway & Delhi–Noida Direct Corridor",
    description:
      "Fast urban connection linking Noida sectors with Delhi through DND Flyway, Kalindi Kunj, or Mayur Vihar Link Road.",
    towns: ["Noida Sector 18", "Mayur Vihar", "Ashram", "Sarai Kale Khan"],
    stops: [
      "DND Flyway Plaza",
      "Mayur Vihar Food Corner",
      "Sarai Kale Khan Fuel Station",
    ],
    roadCondition:
      "Multi-lane signal-free urban expressways and arterial roads.",
    tollInfo:
      "DND Flyway is toll-free; MCD commercial vehicle entry tax (₹100) applies at Delhi border.",
    tollEstimate: "₹100 (Delhi MCD Tax)",
  },
  "delhi-noida": {
    highway: "DND Flyway, Chilla Border & Ring Road Corridor",
    description:
      "Direct urban transit from Delhi to Noida via DND Flyway or Noida Link Road.",
    towns: ["Sarai Kale Khan", "Akshardham", "Mayur Vihar", "Noida Sector 18"],
    stops: ["Ashram Flyover Corner", "Akshardham Rest Point"],
    roadCondition: "Wide urban expressway corridors.",
    tollInfo: "Toll-free entry into Noida from Delhi.",
    tollEstimate: "₹0 (Toll-free)",
  },
  "noida-agra": {
    highway: "Yamuna Expressway (165 km 6-Lane Expressway)",
    description:
      "High-speed Yamuna Expressway linking Noida/Greater Noida directly with Mathura and Agra past Jewar and Tappal.",
    towns: ["Greater Noida", "Jewar", "Tappal", "Raya (Mathura)", "Kuberpur (Agra)"],
    stops: [
      "Jewar Toll Plaza Midway Food Court (Milestone 38)",
      "Mathura Cut Food Mall & Rest Area (Milestone 95)",
      "Agra Toll Plaza Refreshment Corner",
    ],
    roadCondition:
      "6-lane access-controlled concrete expressway.",
    tollInfo:
      "Yamuna Expressway Fastag toll approx. ₹445–₹520 one way for cars (billed at actuals).",
    tollEstimate: "₹445–₹520 (Fastag)",
  },
  "agra-noida": {
    highway: "Yamuna Expressway (165 km 6-Lane Expressway)",
    description:
      "Direct return along the Yamuna Expressway from Agra through Mathura exit and Jewar into Greater Noida & Noida.",
    towns: ["Kuberpur", "Mathura Exit", "Tappal", "Jewar", "Greater Noida"],
    stops: [
      "Agra Toll Plaza Milestone Point",
      "Mathura Expressway Food Plaza",
      "Jewar Toll Plaza Food Court",
    ],
    roadCondition: "6-lane access-controlled expressway.",
    tollInfo:
      "Approx. ₹445–₹520 one way Fastag toll on Yamuna Expressway (actuals).",
    tollEstimate: "₹445–₹520 (Fastag)",
  },
};

function cleanCityKey(name: string): string {
  return (name || "")
    .replace(/\([^)]*\)/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function getHighwayCorridorFallback(fromCity: string, toCity: string, distVal: number) {
  const fromClean = cleanCityKey(fromCity);
  const toClean = cleanCityKey(toCity);
  const estLow = distVal <= 40 ? 0 : Math.max(60, Math.round((distVal / 70) * 85));
  const estHigh = distVal <= 40 ? 90 : Math.max(120, Math.round((distVal / 55) * 115));
  const tollEstimate = distVal <= 40 ? "₹0–₹90 (Local)" : `₹${estLow}–₹${estHigh} (Est. Fastag)`;

  const cityHubs: Record<string, { nh: string; gate: string }> = {
    ayodhya: { nh: "NH-27 / NH-330", gate: "Ayodhya Bypass (Barabanki / Sultanpur side)" },
    varanasi: { nh: "NH-19 / NH-31 / NH-135A", gate: "Varanasi Ring Road / Babatpur" },
    lucknow: { nh: "NH-27 / NH-30 / Purvanchal Expy", gate: "Shaheed Path / Barabanki" },
    prayagraj: { nh: "NH-19 / NH-30 / NH-330", gate: "Jhunsi / Phaphamau Bridge" },
    delhi: { nh: "Yamuna Expy / NH-9 / NH-19", gate: "Noida / Ghaziabad Expressway" },
    gorakhpur: { nh: "NH-27 / NH-24", gate: "Khalilabad / Basti Corridor" },
    kanpur: { nh: "NH-19 / NH-27", gate: "Unnao / Rama Devi Highway" },
    agra: { nh: "NH-19 / Agra–Lucknow Expy", gate: "Kuberpur Interchange" },
    gaya: { nh: "NH-19 / NH-22", gate: "Dobhi / Sasaram GT Road" },
    patna: { nh: "NH-31 / NH-922", gate: "Bihta / Buxar Bypass" },
  };

  const fHub = cityHubs[fromClean];
  const tHub = cityHubs[toClean];
  const nhCombined = fHub && tHub
    ? `${fHub.nh} → ${tHub.nh}`
    : fHub?.nh || tHub?.nh || "National Highway (NH) & State Expressway Network";

  const towns = [
    fHub?.gate || `${fromCity} Bypass`,
    "Midway Highway Junction",
    tHub?.gate || `${toCity} Outer Ring Road`,
  ];

  return {
    highway: `${nhCombined} (${fromCity}–${toCity} Corridor)`,
    description: `Connected via ${nhCombined}, routing from ${fromCity} past ${towns.join(" and ")} into ${toCity} with multi-lane highway stretches and town bypasses.`,
    towns,
    tollInfo: `Fastag automatic toll collection along ${nhCombined}. Estimated Fastag tolls around ${tollEstimate} one way (billed strictly at actuals).`,
    tollEstimate,
  };
}

export function getRouteDetails(
  fromCity: string,
  toCity: string,
  distance?: number,
  duration?: string
): RouteDetails {
  const normFrom = cleanCityKey(fromCity);
  const normTo = cleanCityKey(toCity);
  const routeKey = `${normFrom}-${normTo}`;
  const reverseKey = `${normTo}-${normFrom}`;
  const distVal = distance || 150;

  const mappedData =
    HIGHWAY_ROUTE_MAPPING[routeKey] || HIGHWAY_ROUTE_MAPPING[reverseKey];
  const fallback = getHighwayCorridorFallback(fromCity, toCity, distVal);

  const highway = mappedData?.highway || fallback.highway;
  const highwayDescription = mappedData?.description || fallback.description;
  const intermediateTowns = mappedData?.towns || fallback.towns;
  const tollEstimate = mappedData?.tollEstimate || fallback.tollEstimate;

  const roadCondition =
    mappedData?.roadCondition ||
    `Well-maintained 4-to-6 lane national highway and paved bypass corridors between ${fromCity} and ${toCity}.`;

  const tollInfo = mappedData?.tollInfo || fallback.tollInfo;

  const majorStops =
    mappedData?.stops || [
      `${fromCity} Highway Bypass Food Court`,
      `${intermediateTowns[0] || "Midway"} Family Dhaba & Fuel Stop`,
      `Clean Highway Plaza & Restroom Break en route to ${toCity}`,
      `${toCity} Outer Ring Road / Toll Plaza Approach`,
    ];

  const popularDestinations =
    CITY_DESTINATIONS_DATA[normTo] || [
      `Popular Temples & Spiritual Shrines in ${toCity}`,
      `Top Historical Monuments & Heritage Landmarks in ${toCity}`,
      `Central Markets & Shopping Hubs in ${toCity}`,
      `Scenic Sightseeing Points & City Parks in ${toCity}`,
      `Nearby Cultural Attractions in ${toCity}`,
    ];

  const pickupLocalities =
    CITY_PICKUP_AREAS_DATA[normFrom] || [
      `${fromCity} Airport / Domestic Flight Terminal`,
      `${fromCity} Main Railway Junction / Station`,
      `Central Bus Stand / Interstate Bus Terminal`,
      `Prominent Hotels & Commercial Districts in ${fromCity}`,
      `Doorstep Home & Residential Colony Pickup across ${fromCity}`,
    ];

  const travelPurposes = [
    `Family Holidays & Pilgrimage Darshan trips to ${toCity}`,
    `Airport & Railway Station connectivity from ${fromCity} to ${toCity}`,
    `Corporate Meetings, Business Travel & Office Commutes`,
    `Outstation Weekend Getaways & Leisure Road Trips`,
    `Wedding, Event & Group Travel assistance`,
  ];

  const durVal = duration || "3 - 4 hrs";

  const travelTimes = [
    {
      trafficType: "Normal Traffic (Recommended)",
      duration: durVal,
      description: `Smooth driving along highway stretches with recommended speed limits (60–80 km/h). Ideal for daytime travel.`,
    },
    {
      trafficType: "Peak Traffic / City Exits",
      duration: `+30 to 45 min extra`,
      description: `During morning (8 AM – 11 AM) and evening (5 PM – 8 PM) peak hours around city borders and bypass junctions.`,
    },
    {
      trafficType: "Early Morning / Late Night",
      duration: `Quickest journey (approx 15-20% faster)`,
      description: `Low vehicular density on expressways allows smooth, uninterrupted cruising. Dedicated night-experienced drivers.`,
    },
  ];

  const bookingInfo = {
    cancellation:
      "Free cancellation is available up to 2 hours before driver dispatch. Zero cancellation fee on advance intimation.",
    waiting:
      "Up to 30 minutes of free waiting time at your doorstep or pickup point. Extended waiting billed at nominal hourly rates.",
    luggage:
      "Sedans carry 2–3 medium suitcases; SUVs (Ertiga/Innova) hold 4–5 large bags; Tempo Travellers feature dedicated boot space for 10–18 bags.",
    bookingProcess:
      "1. Select cab & trip type (One Way / Round Trip). 2. Share pickup address & travel time via call/WhatsApp. 3. Receive fixed price confirmation with driver details before arrival.",
  };

  return {
    highway,
    highwayDescription,
    roadCondition,
    tollInfo,
    tollEstimate,
    intermediateTowns,
    majorStops,
    popularDestinations,
    pickupLocalities,
    travelPurposes,
    travelTimes,
    bookingInfo,
  };
}

export function getCityDetails(
  city: string,
  mode: "taxi" | "airport" | "sightseeing" | "tempo" = "taxi"
): CityDetails {
  const normCity = (city || "").trim().toLowerCase();

  const destinations =
    CITY_DESTINATIONS_DATA[normCity] || [
      `Prominent Temples & Shrines in ${city}`,
      `Historical Heritage Sites & Monuments in ${city}`,
      `Cultural Attractions & City Viewpoints in ${city}`,
      `Traditional Markets & Souvenir Hubs in ${city}`,
      `Famous Parks & Memorials in ${city}`,
    ];

  const pickupAreas =
    CITY_PICKUP_AREAS_DATA[normCity] || [
      `${city} Airport / Air Terminal Pickup`,
      `${city} Main Railway Junction / Station`,
      `Central Bus Terminal & Interstate Stand`,
      `Major City Hotels, Resorts & Guest Houses`,
      `Door-to-door Residential Neighborhood Pickup across ${city}`,
    ];

  let stops: string[] = [];
  let highways: string[] = [];
  let highwayDescription = "";
  let distanceOverview = {
    distanceRange: "5 – 30 km (City Local) | 50 – 300 km (Outstation)",
    durationRange: "20 min – 1 hr (Local) | Custom for outstation",
    type: "Door-to-door Local & Outstation Taxi",
  };
  let roadCondition =
    "Smooth city arterial roads, elevated bypass flyovers, and well-connected 4-lane state and national highways.";
  let tollInfo =
    "City travel has zero toll. Highway and expressway trips are Fastag enabled; toll charges are billed at actuals.";

  if (mode === "airport") {
    stops = [
      "Airport Terminal Arrival / Departure Curbside Pickup Point",
      "Designated Airport Prepaid Cab Lane",
      "Expressway / Flyover Link to City Hotels",
      "Midway Refreshment & Tea Corner",
    ];
    highways = [
      `${city} Airport Expressway & Elevated Corridor`,
      "Connected Ring Road & National Highway Arteries",
      "Direct City Center Bypass Route",
    ];
    highwayDescription =
      `Fast-track airport transit connecting ${city} Airport with key city sectors, hotels, railway stations, and suburban residential zones via signal-free elevated roads and highways.`;
    distanceOverview = {
      distanceRange: "15 – 35 km (Terminal to City / Hotel Hubs)",
      durationRange: "30 – 50 mins (Live Flight Tracked)",
      type: "Dedicated Airport Transfer Pickup & Drop",
    };
    roadCondition =
      "Signal-free airport expressway and wide arterial roads ensuring punctual arrival for flights.";
    tollInfo =
      "Airport parking fee and expressway toll charged at actual receipts. Transparent upfront fare calculation.";
  } else if (mode === "sightseeing") {
    stops = [
      "Morning Temple Darshan & Spiritual Halts",
      "Midway Traditional Lunch / Famous Food Plaza Halt",
      "Heritage Monument & Guided Photography Point",
      "Evening Market, Souvenir & River Ghat Aarti Stop",
    ];
    highways = [
      `${city} Heritage Circuit Corridor`,
      "City Ring Road & Riverside Boulevard",
      "Temple Connectivity & Bypass Routes",
    ];
    highwayDescription =
      `Customized local tour circuit covering the top historical monuments, temples, and riverside ghats in ${city} with parking assistance and local driver guidance.`;
    distanceOverview = {
      distanceRange: "40 – 80 km (Half Day) | 80 – 120 km (Full Day)",
      durationRange: "4 Hours (Half Day) | 8 to 12 Hours (Full Day)",
      type: "Sightseeing Rental Packages (Flexible Hours & Km)",
    };
    roadCondition =
      "Paved city heritage roads, temple corridors, and clean tourist routes with convenient parking spots.";
    tollInfo =
      "City parking and monument entry fees to be borne directly by traveler. No hidden taxes.";
  } else if (mode === "tempo") {
    stops = [
      "Highway Food Court & Family Restaurant Break",
      "Major Expressways & Toll Plaza Interchanges",
      "Restroom & Refreshment Waypoints for Groups",
      "Pilgrimage Circuit Entry Points & Fuel Halts",
    ];
    highways = [
      `Primary National Highways & Expressways from ${city}`,
      "Intercity 4/6 Lane Corridors with Dedicated Bus/Van Lanes",
      "State Highway Connecting Arterial Routes",
    ];
    highwayDescription =
      `${city} offers excellent high-speed connectivity via multi-lane expressways and national corridors, ideally suited for smooth Tempo Traveller group journeys.`;
    distanceOverview = {
      distanceRange: "50 km - 500+ km depending on route",
      durationRange: "1 hr - 12+ hrs depending on destination",
      type: "Group Travel, Pilgrimage & Luxury Outstation Van",
    };
    roadCondition =
      "Broad 4-to-6 lane highways with smooth asphalt and minimal turbulence, ideal for group passenger comfort.";
    tollInfo =
      "Commercial vehicle toll & state border permit charges billed transparently at actuals.";
  } else {
    // Taxi mode
    stops = [
      "City Entry & Exit Highway Points",
      "Family Highway Dhaba & Food Court",
      "Fuel Station & Clean Restroom Break",
      "Major Expressway / Toll Interchange",
    ];
    highways = [
      `Primary National Highways (NH) serving ${city}`,
      `State Expressways & Outer Ring Road Corridors`,
      `Intercity Connecting 4-Lane Highways`,
    ];
    highwayDescription =
      `${city} is exceptionally connected via 4-lane and 6-lane national highways, state expressways, and bypass corridors, making one-way and round-trip outstation journeys seamless.`;
    distanceOverview = {
      distanceRange: "City Local (per km) | Outstation (Custom Km)",
      durationRange: "Immediate on-call dispatch (24x7)",
      type: "One-Way Drop & Round-Trip Outstation Taxi",
    };
  }

  const travelPurposes =
    mode === "airport"
      ? [
          "Flight Arrival Pickup with Meet & Greet assistance",
          "Timely Airport Drop for Scheduled Departures",
          "Hotel & Resort Transfers for Air Passengers",
          "Corporate & VIP Executive Airport Transfers",
          "Connecting Airport to Outstation Towns Transfers",
        ]
      : mode === "sightseeing"
      ? [
          "Family Heritage & Sightseeing Day Tours",
          "Pilgrimage & Sacred Temple Darshan Circuits",
          "Senior Citizen & Group Sightseeing with easy boarding",
          "Cultural Exploration, Shopping & Ghat Aarti Visits",
          "Corporate Team Outings & Educational Excursions",
        ]
      : mode === "tempo"
      ? [
          "Family Vacations & Large Group Holiday Tours",
          "Pilgrimage Circuits (Char Dham, Ayodhya, Varanasi, Mathura)",
          "Wedding Guest Transfers & Baraat Conveyance",
          "Corporate Offsites, Team Tours & Conferences",
          "School & College Educational Excursions",
        ]
      : [
          "Airport & Railway Station Commutes",
          "Corporate Meetings & Daily Office Travel",
          "Family Functions, Weddings & Pilgrimage Journeys",
          "Outstation Intercity Travel & Weekend Holidays",
          "Emergency & Round-the-Clock On-Call Cab Service",
        ];

  const bookingInfo = {
    cancellation:
      "Free cancellation is available before driver dispatch. Instant cancellation support via call or WhatsApp.",
    waiting:
      mode === "airport"
        ? "Up to 45 minutes of free waiting for flight arrivals (tracked live with your flight number)."
        : "Up to 30 minutes of complimentary waiting at your doorstep. Sightseeing packages include full duration.",
    luggage:
      "Choose Sedan for 2–3 medium bags, SUV for 4–5 large suitcases, or Tempo Traveller for large group luggage.",
    bookingProcess:
      "Select your car, confirm pickup time and location over WhatsApp or call, and get driver details 30 minutes before arrival.",
  };

  return {
    destinations,
    stops,
    highways,
    highwayDescription,
    pickupAreas,
    distanceOverview,
    roadCondition,
    tollInfo,
    travelPurposes,
    bookingInfo,
  };
}
