export interface RouteItem {
  id: string;
  title: string;
  category: "circuits" | "day-trips" | "transfers";
  duration: string;
  distanceKm: string;
  stops: string;
  note: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  category?: "heritage" | "wildlife" | "crafts-wellness" | "hills-coast";
  summary: string;
  bestMonths: string;
  image: string;
  routeMatch: string;
  lat?: number;
  lng?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: "culture" | "highlands" | "coast-wildlife";
  image: string;
  aspect: "landscape" | "portrait";
  routeMatch: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "sigiriya-sunrise",
    title: "Sigiriya Lion Rock at Sunrise",
    location: "Cultural Triangle",
    category: "culture",
    image: "/images/sigiriya.jpg",
    aspect: "portrait",
    routeMatch: "Sigiriya Rock Fortress",
  },
  {
    id: "southern-coast-sunset",
    title: "Palm-Fringed Southern Coastline",
    location: "South Coast",
    category: "coast-wildlife",
    image: "/images/hero.jpg",
    aspect: "landscape",
    routeMatch: "Highlands to South Coast",
  },
  {
    id: "nine-arches-ella",
    title: "Blue Train on Nine Arches Bridge",
    location: "Ella, Hill Country",
    category: "highlands",
    image: "/images/ella.jpg",
    aspect: "portrait",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "yala-elephants",
    title: "Wild Elephants in Yala National Park",
    location: "Yala, Southern Province",
    category: "coast-wildlife",
    image: "/images/yala-elephants.jpg",
    aspect: "landscape",
    routeMatch: "Highlands to South Coast",
  },
  {
    id: "kandy-temple",
    title: "Temple of the Sacred Tooth Relic",
    location: "Kandy Lake",
    category: "culture",
    image: "/images/kandy.jpg",
    aspect: "portrait",
    routeMatch: "Kandy Sacred City",
  },
  {
    id: "nuwara-eliya-tea",
    title: "Ceylon Tea Estates in Morning Mist",
    location: "Nuwara Eliya",
    category: "highlands",
    image: "/images/nuwara-eliya-tea.jpg",
    aspect: "landscape",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "mirissa-crescent",
    title: "Golden Hour over Mirissa Bay",
    location: "Mirissa Beach",
    category: "coast-wildlife",
    image: "/images/mirissa.jpg",
    aspect: "portrait",
    routeMatch: "Galle Fort and Mirissa Coast",
  },
  {
    id: "galle-fort-lighthouse",
    title: "Galle Dutch Fort & Lighthouse",
    location: "Galle Fort",
    category: "culture",
    image: "/images/galle-fort.jpg",
    aspect: "landscape",
    routeMatch: "Galle Fort and Mirissa Coast",
  },
];

export const BUSINESS = {
  name: "BPW Tours",
  legalName: "BPW Tours Sri Lanka",
  domain: "https://bpwtours.com",
  streetAddress: "No. 74, 2nd Mile Post, Godigamuwa",
  address: "No. 74, 2nd Mile Post, Godigamuwa, Gonapola, Sri Lanka",
  locality: "Gonapola",
  region: "Western Province",
  country: "LK",
  guideName: "Brian Paul Wimalasena",
  guideExperience: "Over 5 years of experience guiding private tours across Sri Lanka",
  vehicle: "Air-conditioned Toyota Prius hybrid",
  phonePrimary: "(+94) 71 311 9494",
  phonePrimaryHref: "tel:+94713119494",
  phoneSecondary: "(+94) 77 489 9494",
  phoneSecondaryHref: "tel:+94774899494",
  phoneTertiary: "(+94) 71 701 4242",
  phoneTertiaryHref: "tel:+94717014242",
  whatsappNumber: "94713119494",
  email: "elanstephen16@gmail.com",
  emailSecondary: "bpwcricket@gmail.com",
  mapsQuery: "No. 74, 2nd Mile Post, Godigamuwa, Gonapola, Sri Lanka",
} as const;

export const ROUTES: RouteItem[] = [
  {
    id: "classic-triangle-hills",
    title: "Cultural Triangle and Hill Country",
    category: "circuits",
    duration: "7 days",
    distanceKm: "780 km",
    stops: "Negombo, Sigiriya, Kandy, Nuwara Eliya, Ella",
    note: "Private car with driver, hotel guidance included",
  },
  {
    id: "island-south-circuit",
    title: "Highlands to South Coast",
    category: "circuits",
    duration: "10 days",
    distanceKm: "1,050 km",
    stops: "Sigiriya, Kandy, Ella, Yala, Mirissa, Galle",
    note: "Combines heritage sites, tea country and beaches",
  },
  {
    id: "family-coastal-loop",
    title: "Family Culture and Coast",
    category: "circuits",
    duration: "5 days",
    distanceKm: "540 km",
    stops: "Kandy, Pinnawala, Bentota, Galle Fort, Mirissa",
    note: "Shorter daily drives paced for children",
  },
  {
    id: "sigiriya-day",
    title: "Sigiriya Rock Fortress",
    category: "day-trips",
    duration: "1 day",
    distanceKm: "340 km",
    stops: "Colombo or Gonapola, Dambulla Cave Temple, Sigiriya",
    note: "Early morning departure to beat midday heat",
  },
  {
    id: "kandy-day",
    title: "Kandy Sacred City",
    category: "day-trips",
    duration: "1 day",
    distanceKm: "240 km",
    stops: "Temple of the Tooth, Royal Botanical Gardens, Kandy Lake",
    note: "Door-to-door pickup from Colombo or west coast",
  },
  {
    id: "galle-mirissa-day",
    title: "Galle Fort and Mirissa Coast",
    category: "day-trips",
    duration: "1 day",
    distanceKm: "290 km",
    stops: "Southern Expressway, Galle Dutch Fort, Mirissa Beach",
    note: "Flexible coastal stops and return by evening",
  },
  {
    id: "bia-colombo",
    title: "Bandaranaike Airport to Colombo or South Coast",
    category: "transfers",
    duration: "1 to 3 h",
    distanceKm: "35 to 160 km",
    stops: "CMB Arrivals meet-and-greet, direct expressway drop-off",
    note: "Flight tracking included for delayed arrivals",
  },
  {
    id: "bia-kandy-ella",
    title: "Bandaranaike Airport to Kandy or Ella",
    category: "transfers",
    duration: "3 to 6 h",
    distanceKm: "115 to 230 km",
    stops: "Direct transfer with refreshment and scenic stops",
    note: "Air-conditioned vehicle with luggage space",
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "sigiriya",
    name: "Sigiriya Lion Rock",
    region: "Cultural Triangle",
    category: "heritage",
    summary: "Fifth-century rock fortress rising above emerald jungle plains with ancient frescoes and water gardens.",
    bestMonths: "Jan to Sep",
    image: "/images/sigiriya.jpg",
    routeMatch: "Sigiriya Rock Fortress",
  },
  {
    id: "ceylon-tea",
    name: "Ceylon Tea Estates",
    region: "Nuwara Eliya & Ella",
    category: "hills-coast",
    summary: "Walk misty emerald tea plantations and tour working hill-country factories with fresh Ceylon tastings.",
    bestMonths: "Jan to May",
    image: "/images/nuwara-eliya-tea.jpg",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "safari-wildlife",
    name: "Safari Wildlife Parks",
    region: "Yala & Udawalawe",
    category: "wildlife",
    summary: "Private 4×4 jeep safaris spotting wild elephants, leopards, peacocks and crocodiles in national parks.",
    bestMonths: "Feb to Jul",
    image: "/images/yala-elephants.jpg",
    routeMatch: "Highlands to South Coast",
  },
  {
    id: "pinnawala-elephants",
    name: "Pinnawala Domestic Elephants",
    region: "Kegalle, Sabaragamuwa",
    category: "wildlife",
    summary: "Watch Sri Lankan domestic elephants gather and bathe along the Maha Oya river on the way to Kandy.",
    bestMonths: "Year-round",
    image: "/images/pinnawala-elephants.jpg",
    routeMatch: "Family Culture and Coast",
  },
  {
    id: "whale-watching",
    name: "Whale Watching",
    region: "Mirissa, South Coast",
    category: "wildlife",
    summary: "Morning boat excursions off the southern shelf to spot blue whales, sperm whales and spinner dolphins.",
    bestMonths: "Nov to Apr",
    image: "/images/whale-watching.jpg",
    routeMatch: "Galle Fort and Mirissa Coast",
  },
  {
    id: "ceylon-gems",
    name: "Ceylon Gem Mines & Cutters",
    region: "Ratnapura & Meetiyagoda",
    category: "crafts-wellness",
    summary: "Visit traditional moonstone and blue sapphire mines, lapidary cutters and certified local gem galleries.",
    bestMonths: "Year-round",
    image: "/images/gems.jpg",
    routeMatch: "Family Culture and Coast",
  },
  {
    id: "spice-gardens",
    name: "Sri Lanka Spice Gardens",
    region: "Matale & Mawanella",
    category: "crafts-wellness",
    summary: "Guided walks through fragrant groves of Ceylon cinnamon, cardamom, cloves, pepper and vanilla.",
    bestMonths: "Year-round",
    image: "/images/spices.jpg",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "batik-workshops",
    name: "Traditional Batik Craft",
    region: "Kandy & Matale",
    category: "crafts-wellness",
    summary: "Watch local artisans hand-wax and dye silk and cotton batik sarongs, wall hangings and resort wear.",
    bestMonths: "Year-round",
    image: "/images/batik.jpg",
    routeMatch: "Kandy Sacred City",
  },
  {
    id: "coastal-seafood",
    name: "Fresh Coastal Seafood",
    region: "Negombo, Bentota & Mirissa",
    category: "hills-coast",
    summary: "Savour grilled Indian Ocean prawns, Sri Lankan lagoon crab curry and catch-of-the-day by the water.",
    bestMonths: "Nov to Apr",
    image: "/images/seafood.jpg",
    routeMatch: "Galle Fort and Mirissa Coast",
  },
  {
    id: "ayurvedic-spa",
    name: "Ayurvedic Herbal Spa",
    region: "Bentota, Kandy & South Coast",
    category: "crafts-wellness",
    summary: "Unwind with authentic Sri Lankan warm-oil massages, herbal steam baths and wellness treatments.",
    bestMonths: "Year-round",
    image: "/images/ayurveda.jpg",
    routeMatch: "Highlands to South Coast",
  },
  {
    id: "ella",
    name: "Nine Arches Bridge",
    region: "Ella, Hill Country",
    category: "hills-coast",
    summary: "Iconic colonial stone railway viaduct surrounded by lush tea hills and misty mountain valleys.",
    bestMonths: "Jan to May",
    image: "/images/ella.jpg",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "kandy",
    name: "Temple of the Tooth",
    region: "Kandy",
    category: "heritage",
    summary: "Sri Lanka’s revered Buddhist sanctuary beside Kandy Lake, cultural gateway to the central highlands.",
    bestMonths: "Dec to Apr",
    image: "/images/kandy.jpg",
    routeMatch: "Kandy Sacred City",
  },
  {
    id: "seetha-amman-kovil",
    name: "Seetha Amman Kovil",
    region: "Sita Eliya, Nuwara Eliya",
    category: "heritage",
    summary: "Colourful hill-country Hindu temple set beside a mountain stream, revered in the Ramayana trail.",
    bestMonths: "Jan to May",
    image: "/images/seetha-amman-kovil.jpg",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "hakgala-gardens",
    name: "Hakgala Botanical Gardens",
    region: "Nuwara Eliya",
    category: "hills-coast",
    summary: "Cool-climate rose terraces, orchid houses and misty mountain views below towering Hakgala Rock.",
    bestMonths: "Feb to May",
    image: "/images/hakgala-gardens.jpg",
    routeMatch: "Cultural Triangle and Hill Country",
  },
  {
    id: "peradeniya-gardens",
    name: "Peradeniya Botanical Gardens",
    region: "Kandy",
    category: "hills-coast",
    summary: "Walk beneath the towering Royal Palm Avenue, giant bamboo groves and historic orchid conservatory.",
    bestMonths: "Dec to Apr",
    image: "/images/peradeniya-gardens.jpg",
    routeMatch: "Kandy Sacred City",
  },
  {
    id: "kandyan-dancing",
    name: "Kandyan Dancing & Cultural Shows",
    region: "Kandy",
    category: "heritage",
    summary: "Vibrant evening performances of traditional Kandyan drums, ceremonial Ves dancers and fire walking.",
    bestMonths: "Year-round",
    image: "/images/kandyan-dancing.jpg",
    routeMatch: "Kandy Sacred City",
  },
  {
    id: "surfing-turtles",
    name: "Surfing & Turtle Watching",
    region: "Weligama, Hikkaduwa & Kosgoda",
    category: "wildlife",
    summary: "Catch warm Indian Ocean surf breaks and visit coastal sea-turtle conservation beaches along the south coast.",
    bestMonths: "Nov to Apr",
    image: "/images/surfing-turtles.jpg",
    routeMatch: "Galle Fort and Mirissa Coast",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "When is the best time to visit Sri Lanka?",
    answer: "December to April brings dry weather to the west coast, south coast and hill country. May to September favours the east coast and the Cultural Triangle, so private routes work year-round.",
  },
  {
    question: "Are private driver-guided tours worth it?",
    answer: "Yes. Public rail and buses are slow between heritage sites and beaches. A private vehicle lets you start early at Sigiriya, stop for tea in the hills and reach hotels door to door without repacking.",
  },
  {
    question: "Can we combine culture, hills and beaches in one trip?",
    answer: "Most seven-to-ten-day itineraries link Sigiriya and Kandy with Ella’s tea country before finishing on the south coast at Mirissa or Galle.",
  },
  {
    question: "Is Sri Lanka suitable for family travel?",
    answer: "Yes. We pace daily drives for children and older travellers, choose calm coastal stays and adjust stops whenever your group wants extra rest.",
  },
  {
    question: "How do booking and pricing work?",
    answer: "Submit your arrival date, group size and preferred route below. We confirm vehicle availability and send a written quote by email and WhatsApp before you commit.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
