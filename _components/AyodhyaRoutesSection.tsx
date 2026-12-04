import CityRoutesGrid from "./CityRoutesGrid";

const routes = [
    { slug: "lucknow", fromCity: "Lucknow", toCity: "Ayodhya", distance: 135, duration: "2.5 - 3 hrs" },
    { slug: "varanasi", fromCity: "Varanasi", toCity: "Ayodhya", distance: 220, duration: "4 - 5 hrs" },
    { slug: "prayagraj", fromCity: "Prayagraj", toCity: "Ayodhya", distance: 165, duration: "3.5 - 4 hrs" },
    { slug: "delhi", fromCity: "Delhi", toCity: "Ayodhya", distance: 635, duration: "9.5 - 11 hrs" },
    { slug: "gorakhpur", fromCity: "Gorakhpur", toCity: "Ayodhya", distance: 135, duration: "2.5 - 3.5 hrs" },
    { slug: "kanpur", fromCity: "Kanpur", toCity: "Ayodhya", distance: 215, duration: "4 - 5 hrs" },
    { slug: "patna", fromCity: "Patna", toCity: "Ayodhya", distance: 375, duration: "7.5 - 8.5 hrs" },
    { slug: "agra", fromCity: "Agra", toCity: "Ayodhya", distance: 470, duration: "7 - 8.5 hrs" },
    { slug: "mathura", fromCity: "Mathura", toCity: "Ayodhya", distance: 525, duration: "8 - 9 hrs" },
    { slug: "basti", fromCity: "Basti", toCity: "Ayodhya", distance: 70, duration: "1.5 hrs" },
    { slug: "gonda", fromCity: "Gonda", toCity: "Ayodhya", distance: 55, duration: "1.5 hrs" },
    { slug: "sultanpur", fromCity: "Sultanpur", toCity: "Ayodhya", distance: 65, duration: "1.5 - 2 hrs" },
    { slug: "faizabad", fromCity: "Faizabad", toCity: "Ayodhya", distance: 8, duration: "20 min" },
    { slug: "jaunpur", fromCity: "Jaunpur", toCity: "Ayodhya", distance: 165, duration: "3.5 - 4.5 hrs" },
    { slug: "pratapgarh", fromCity: "Pratapgarh", toCity: "Ayodhya", distance: 110, duration: "2.5 - 3 hrs" },
    { slug: "rae-bareli", fromCity: "Rae Bareli", toCity: "Ayodhya", distance: 145, duration: "3 - 3.5 hrs" },
    { slug: "ambedkar-nagar", fromCity: "Ambedkar Nagar", toCity: "Ayodhya", distance: 65, duration: "1.5 - 2 hrs" },
    { slug: "azamgarh", fromCity: "Azamgarh", toCity: "Ayodhya", distance: 145, duration: "3 - 4 hrs" },
    { slug: "deoria", fromCity: "Deoria", toCity: "Ayodhya", distance: 195, duration: "4 - 5 hrs" },
    { slug: "maharajganj", fromCity: "Maharajganj", toCity: "Ayodhya", distance: 205, duration: "4.5 - 5.5 hrs" },
    { slug: "bareilly", fromCity: "Bareilly", toCity: "Ayodhya", distance: 385, duration: "7 - 8 hrs" },
    { slug: "moradabad", fromCity: "Moradabad", toCity: "Ayodhya", distance: 475, duration: "8.5 - 9.5 hrs" },
    { slug: "aligarh", fromCity: "Aligarh", toCity: "Ayodhya", distance: 505, duration: "8.5 - 9.5 hrs" },
    { slug: "ghaziabad", fromCity: "Ghaziabad", toCity: "Ayodhya", distance: 615, duration: "9.5 - 10.5 hrs" },
    { slug: "noida", fromCity: "Noida", toCity: "Ayodhya", distance: 615, duration: "9.5 - 10.5 hrs" },
    { slug: "greater-noida", fromCity: "Greater Noida", toCity: "Ayodhya", distance: 595, duration: "9 - 10 hrs" },
    { slug: "meerut", fromCity: "Meerut", toCity: "Ayodhya", distance: 590, duration: "9.5 - 10.5 hrs" },
    { slug: "gaya", fromCity: "Gaya", toCity: "Ayodhya", distance: 410, duration: "8 - 9 hrs" },
    { slug: "bodh-gaya", fromCity: "Bodh Gaya", toCity: "Ayodhya", distance: 420, duration: "8.5 - 9.5 hrs" },
    { slug: "muzaffarpur", fromCity: "Muzaffarpur", toCity: "Ayodhya", distance: 375, duration: "7.5 - 8.5 hrs" },
    { slug: "darbhanga", fromCity: "Darbhanga", toCity: "Ayodhya", distance: 410, duration: "8.5 - 9.5 hrs" },
    { slug: "vrindavan", fromCity: "Vrindavan", toCity: "Ayodhya", distance: 520, duration: "8 - 9 hrs" },
    { slug: "jaipur", fromCity: "Jaipur", toCity: "Ayodhya", distance: 710, duration: "11.5 - 13 hrs" },
    { slug: "haridwar", fromCity: "Haridwar", toCity: "Ayodhya", distance: 675, duration: "11.5 - 13 hrs" },
    { slug: "rishikesh", fromCity: "Rishikesh", toCity: "Ayodhya", distance: 695, duration: "12 - 13.5 hrs" },
    { slug: "dehradun", fromCity: "Dehradun", toCity: "Ayodhya", distance: 725, duration: "12.5 - 14 hrs" },
    { slug: "jhansi", fromCity: "Jhansi", toCity: "Ayodhya", distance: 430, duration: "8 - 9 hrs" },
    { slug: "chitrakoot", fromCity: "Chitrakoot", toCity: "Ayodhya", distance: 260, duration: "5.5 - 6.5 hrs" },
    { slug: "shravasti", fromCity: "Shravasti", toCity: "Ayodhya", distance: 95, duration: "2 - 2.5 hrs" },
    { slug: "kolkata", fromCity: "Kolkata", toCity: "Ayodhya", distance: 860, duration: "15 - 17 hrs" },
    { slug: "ranchi", fromCity: "Ranchi", toCity: "Ayodhya", distance: 590, duration: "11.5 - 13 hrs" },
    { slug: "dhanbad", fromCity: "Dhanbad", toCity: "Ayodhya", distance: 575, duration: "11 - 12.5 hrs" },
    { slug: "jamshedpur", fromCity: "Jamshedpur", toCity: "Ayodhya", distance: 685, duration: "13 - 14.5 hrs" },
    { slug: "bhopal", fromCity: "Bhopal", toCity: "Ayodhya", distance: 730, duration: "13 - 14.5 hrs" },
    { slug: "indore", fromCity: "Indore", toCity: "Ayodhya", distance: 910, duration: "15 - 17 hrs" },
    { slug: "ujjain", fromCity: "Ujjain", toCity: "Ayodhya", distance: 890, duration: "15 - 17 hrs" },
];

export default function AyodhyaRoutesSection() {
    return (
        <CityRoutesGrid
            cityName="Ayodhya"
            citySlug="ayodhya"
            title="Book Cab to Ayodhya from 45+ Cities"
            subtitle="Choose your pickup city and book a cab to Ayodhya"
            routes={routes}
        />
    );
}