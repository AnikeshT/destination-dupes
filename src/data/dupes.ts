export interface DupeDestination {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  vibe: "Beach & Riviera" | "Alpine & Lakes" | "Island Escape" | "Cultural & Historic" | "Exotic Tropical";
  region: "Europe" | "Asia" | "Americas" | "Mediterranean";
  category: "beach" | "mountain" | "island" | "city" | "nature";
  originalName: string;
  originalCountry: string;
  dupeName: string;
  dupeCountry: string;
  originalCost: number; // in USD for 7 days
  dupeCost: number;     // in USD for 7 days
  savingsPercent: number;
  savedAmount: number;
  originalCrowdScore: number; // 0-100 (100 = packed)
  dupeCrowdScore: number;     // 0-100 (low = peaceful)
  rating: number;
  reviewCount: number;
  coordinates: { lat: number; lng: number };
  originalImage: string;
  dupeImage: string;
  heroImage: string;
  gallery: string[];
  whyDupeWins: string;
  originalDrawbacks: string[];
  dupeHighlights: string[];
  bestTimeToVisit: string;
  flightHub: string;
  hotelStyle: string;
  suggestedItinerary: { day: string; title: string; desc: string }[];
}

export const DUPES_DATA: DupeDestination[] = [
  {
    id: "positano-ksamil",
    slug: "positano-amalfi-ksamil-albania",
    title: "Positano & Amalfi Coast vs Ksamil, Albanian Riviera",
    tagline: "Turquoise bays and pastel cliffside tavernas at a fraction of Italian prices.",
    vibe: "Beach & Riviera",
    region: "Europe",
    category: "beach",
    originalName: "Positano / Amalfi",
    originalCountry: "Italy",
    dupeName: "Ksamil & Sarandë",
    dupeCountry: "Albania",
    originalCost: 4850,
    dupeCost: 1350,
    savingsPercent: 72,
    savedAmount: 3500,
    originalCrowdScore: 96,
    dupeCrowdScore: 28,
    rating: 4.95,
    reviewCount: 382,
    coordinates: { lat: 39.7719, lng: 19.9983 },
    originalImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Ksamil offers the exact same Ionian sea clarity, white pebbled coves, and cliff-nestled seafood dining without €300 sunbeds or gridlocked coastal buses.",
    originalDrawbacks: [
      "€35-€50 cocktails and €100+ daily beach lounger fees",
      "Severe car traffic and overcrowded ferries",
      "Bookings required 6–9 months in advance"
    ],
    dupeHighlights: [
      "Four uninhabited paradise islands accessible by wooden rowboat or paddleboard",
      "Fresh grilled sea bass, octopus, and local wine for under €18 per person",
      "UNESCO World Heritage site of Butrint ancient Roman ruins just 10 mins away",
      "Private cliffside boutique hotels overlooking Corfu for under $90/night"
    ],
    bestTimeToVisit: "May to October (Peak beach vibes: June & September)",
    flightHub: "Fly into Corfu (CFU) + 30m scenic ferry, or Tirana (TIA)",
    hotelStyle: "Boutique Beachfront Resorts & Cliff-edge Villas",
    suggestedItinerary: [
      { day: "Day 1", title: "Arrive via Corfu Ferry & Sunset Dinner", desc: "Arrive at Sarandë port, check into your cliff-edge boutique villa, and savor fresh grilled calamari along the Ksamil boardwalk." },
      { day: "Day 2", title: "The Four Islands by Private Boat", desc: "Rent a small traditional wooden boat to explore the secluded white sand islets of Ksamil, swimming in crystal aquamarine water." },
      { day: "Day 3", title: "Ancient Butrint & Mussel Farms", desc: "Tour the 2,500-year-old Greco-Roman amphitheater at Butrint National Park followed by a wooden punt tour on Lake Butrint." },
      { day: "Day 4", title: "Gjipe Canyon & Hidden Cove Trek", desc: "Take a day trip to Gjipe Beach, a dramatic canyon gorge meeting emerald waters untouched by commercial tourism." },
      { day: "Day 5", title: "Blue Eye Spring & Farewell Beach Club", desc: "Visit the mesmerizing subterranean natural spring 'Syri i Kaltër' and toast sunset at Poda Beach Lounge." }
    ]
  },
  {
    id: "santorini-paros",
    slug: "santorini-paros-greece",
    title: "Santorini vs Paros & Antiparos, Cyclades",
    tagline: "Sugar-cube Cycladic architecture, bougainvillea alleys, and sunset tavernas without cruise ship queues.",
    vibe: "Island Escape",
    region: "Mediterranean",
    category: "island",
    originalName: "Santorini",
    originalCountry: "Greece",
    dupeName: "Paros & Antiparos",
    dupeCountry: "Greece",
    originalCost: 4200,
    dupeCost: 1600,
    savingsPercent: 62,
    savedAmount: 2600,
    originalCrowdScore: 98,
    dupeCrowdScore: 35,
    rating: 4.96,
    reviewCount: 412,
    coordinates: { lat: 37.0855, lng: 25.1489 },
    originalImage: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Paros delivers quintessential Aegean whitewashed alleys, marble chapels, and golden sandy beaches with warm hospitality and zero selfie-stick jams.",
    originalDrawbacks: [
      "Over 10,000 cruise passengers flooding Oia alleys daily",
      "Pebble beaches rather than genuine soft golden sand",
      "Average hotel room rates exceeding €650/night for basic caldera views"
    ],
    dupeHighlights: [
      "Naoussa fishing village: chic cocktail bars set on old Venetian harbor docks",
      "Golden Beach & Kolymbithres: sculpted granite boulders and crystal shallows",
      "Antiparos: celebrity favorite island with secluded sea caves just 7 min ferry away",
      "Authentic family tavernas with fresh seafood, feta, and olive oil at local prices"
    ],
    bestTimeToVisit: "May to October (Best balance: June and September)",
    flightHub: "Athens (ATH) + 35m direct domestic flight or 3hr high-speed ferry",
    hotelStyle: "Cycladic Minimalist Suites & Traditional Windmill Stays",
    suggestedItinerary: [
      { day: "Day 1", title: "Arrival in Parikia & Walk to Naoussa", desc: "Wander through the cobbled old town of Parikia before catching the golden hour in the chic seaside harbor of Naoussa." },
      { day: "Day 2", title: "Kolymbithres Granite Coves & Kayaking", desc: "Spend the morning sunbathing and cliff jumping at the natural sculpture rocks of Kolymbithres." },
      { day: "Day 3", title: "Lefkes Mountain Village & Byzantine Trail", desc: "Hike the 1,000-year-old marble-paved Byzantine footpath through olive groves, stopping for Greek coffee in Lefkes square." },
      { day: "Day 4", title: "Antiparos Sea Caves & Tom Hanks' Favorite Taverna", desc: "Hop on the 7-minute ferry to Antiparos, exploring the stalactite cavern and dining on lobster pasta." },
      { day: "Day 5", title: "Sailing the Small Cyclades", desc: "A private catamaran sail around the secret lagoons of Blue Lagoon and Despotiko island." }
    ]
  },
  {
    id: "maldives-lakshadweep",
    slug: "maldives-lakshadweep-india",
    title: "Maldives vs Lakshadweep & Andaman, India",
    tagline: "Luminous turquoise atolls, pristine coral lagoons, and overwater bliss without $1,200/night seaplane transfers.",
    vibe: "Island Escape",
    region: "Asia",
    category: "island",
    originalName: "Maldives",
    originalCountry: "Maldives",
    dupeName: "Lakshadweep & Bangaram",
    dupeCountry: "India",
    originalCost: 6500,
    dupeCost: 1950,
    savingsPercent: 70,
    savedAmount: 4550,
    originalCrowdScore: 88,
    dupeCrowdScore: 16,
    rating: 4.97,
    reviewCount: 245,
    coordinates: { lat: 10.9416, lng: 72.2905 },
    originalImage: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Lakshadweep sits in the exact same Arabian Sea reef biome as the Maldives, featuring glowing bio-luminescent plankton, coral lagoons, and pure isolation at a third of the expense.",
    originalDrawbacks: [
      "Exorbitant seaplane transfers ($600-$1,200 round trip per person)",
      "Strict single-resort island isolation with high dining markups",
      "Rapidly rising tourist luxury bed taxes"
    ],
    dupeHighlights: [
      "Bangaram Atoll: Tear-shaped uninhabited coral islet with crystal glass shallows",
      "Manta ray and sea turtle diving with zero tourist boats in sight",
      "Pristine coconut groves and barefoot luxury beachfront chalets",
      "Authentic coastal curries and fresh grilled kingfish caught daily"
    ],
    bestTimeToVisit: "October to April (Glass-calm seas and crystal underwater clarity)",
    flightHub: "Kochi (COK) + 1.5 hr direct flight to Agatti Airport (AGX)",
    hotelStyle: "Eco-Friendly Atoll Beach Chalets & Heritage Tented Stays",
    suggestedItinerary: [
      { day: "Day 1", title: "Flight Landing on Agatti's Runway in the Ocean", desc: "Land on the legendary strip surrounded by neon turquoise waters, transferred by speedboat to Bangaram." },
      { day: "Day 2", title: "Shipwreck Snorkeling & Sea Turtles", desc: "Explore the sunken princess wreck teaming with iridescent reef fish and green sea turtles." },
      { day: "Day 3", title: "Thinnakara Sandbank Stargazing", desc: "Take a catamaran to Thinnakara sandbank for an open-air seafood barbecue under millions of stars." },
      { day: "Day 4", title: "Scuba Diving & Coral Garden Drift", desc: "A guided scuba dive along the outer coral shelf encountering nurse sharks and giant eagle rays." },
      { day: "Day 5", title: "Sunset Kayak & Bioluminescence", desc: "Paddle through glowing night waters as bioluminescent plankton sparkles around your oars." }
    ]
  },
  {
    id: "bali-lombok",
    slug: "bali-lombok-indonesia",
    title: "Bali vs Lombok & Gili Islands, Indonesia",
    tagline: "Volcanic jungle waterfalls, untouched surf breaks, and tranquil wellness resorts without Canggu traffic jams.",
    vibe: "Exotic Tropical",
    region: "Asia",
    category: "nature",
    originalName: "Bali",
    originalCountry: "Indonesia",
    dupeName: "Lombok & Gili Asahan",
    dupeCountry: "Indonesia",
    originalCost: 3900,
    dupeCost: 1380,
    savingsPercent: 65,
    savedAmount: 2520,
    originalCrowdScore: 94,
    dupeCrowdScore: 26,
    rating: 4.93,
    reviewCount: 310,
    coordinates: { lat: -8.5833, lng: 116.1167 },
    originalImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Lombok represents what Bali was 25 years ago: dramatic volcanic silhouettes of Mt. Rinjani, empty world-class surf bays in Kuta Lombok, and secret Southern Gili islands with zero cars.",
    originalDrawbacks: [
      "2-hour traffic jams between Seminyak and Ubud",
      "Loud beach clubs and overdeveloped coastlines",
      "Recent tourist taxes and rising resort surcharges"
    ],
    dupeHighlights: [
      "Tanjung Aan: Expansive twin horseshoe bays with powdery white sand and turquoise shallows",
      "Tiu Kelep Waterfall: Multi-tiered jungle cascades hidden inside Rinjani's tropical rainforest",
      "Secret Gili Islands (Gili Asahan & Gili Nanggu): Peaceful car-free coral islets",
      "Luxury cliffside private pool villas for under $110/night"
    ],
    bestTimeToVisit: "April to October (Dry season, warm sunshine, and perfect surf swell)",
    flightHub: "Lombok International Airport (LOP) direct from Singapore, KL, or 25m hop from DPS",
    hotelStyle: "Bamboo Eco-Architecture & Minimalist Cliff Villas",
    suggestedItinerary: [
      { day: "Day 1", title: "Arrival in Kuta Lombok & Sunset at Merese Hill", desc: "Settle into a boutique hillside villa and watch the sun dip into the Indian ocean from Bukit Merese." },
      { day: "Day 2", title: "Tanjung Aan Beach & Surf Lessons", desc: "Spend the day on powder-soft sands or catch mellow reef breaks in Gerupuk bay." },
      { day: "Day 3", title: "Mount Rinjani Foothills & Tiu Kelep Waterfall", desc: "Trek through lush cloud forests to bathe in the majestic mist of Sendang Gile and Tiu Kelep falls." },
      { day: "Day 4", title: "The Secret Southwest Gilis", desc: "Private wooden outrigger trip to Gili Nanggu for snorkeling with clownfish on untouched coral gardens." },
      { day: "Day 5", title: "Sasak Cultural Heritage & Farm Feast", desc: "Learn traditional ikat textile weaving in Sade village and savor spicy Ayam Taliwang at an organic farm." }
    ]
  },
  {
    id: "switzerland-georgia",
    slug: "switzerland-svaneti-georgia",
    title: "Swiss Alps vs Svaneti & Kazbegi, Georgia",
    tagline: "Soaring 5,000m glacial peaks, medieval watchtowers, and hearty mountain feasts at 1/4 the Swiss cost.",
    vibe: "Alpine & Lakes",
    region: "Europe",
    category: "mountain",
    originalName: "Zermatt & Swiss Alps",
    originalCountry: "Switzerland",
    dupeName: "Svaneti & Kazbegi",
    dupeCountry: "Georgia",
    originalCost: 5600,
    dupeCost: 1420,
    savingsPercent: 75,
    savedAmount: 4180,
    originalCrowdScore: 92,
    dupeCrowdScore: 22,
    rating: 4.98,
    reviewCount: 295,
    coordinates: { lat: 43.0441, lng: 42.7297 },
    originalImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "The Greater Caucasus mountains are higher and more dramatic than the Alps, with Mt. Shkhara (5,193m), UNESCO stone watchtower villages like Ushguli, and 8,000-year-old natural wine heritage.",
    originalDrawbacks: [
      "$45 simple lunches and $120 daily train passes",
      "Overcrowded viewing platforms at Matterhorn and Jungfraujoch",
      "Overly commercialized and sterile luxury resort atmospheres"
    ],
    dupeHighlights: [
      "Ushguli: Europe's highest continuously inhabited village at 2,200m surrounded by glaciers",
      "Chalaadi Glacier trek through pine forests and raging glacial rivers",
      "Traditional feast (Supra) with molten cheese Khachapuri, Khinkali, and clay vessel Qvevri wine for $10",
      "Modern ski lifts with untracked powder terrain at Tetnuldi for $15/day"
    ],
    bestTimeToVisit: "June to October for hiking; December to April for world-class freeride skiing",
    flightHub: "Tbilisi (TBS) or Kutaisi (KUT) + scenic mountain highway or domestic hopper flight",
    hotelStyle: "Boutique Alpine Design Lodges & Medieval Stone Guesthouses",
    suggestedItinerary: [
      { day: "Day 1", title: "Scenic Flight into Mestia Valley", desc: "Land amidst snow-capped peaks in Mestia, exploring the stone towers and tasting Svanetian Kubdari bread." },
      { day: "Day 2", title: "Chalaadi Glacier Hike", desc: "A thrilling morning trek through suspension bridges and alpine forests directly to the face of Chalaadi Glacier." },
      { day: "Day 3", title: "Jeep Safari to Ancient Ushguli", desc: "4x4 journey to Europe's highest village beneath the monolithic north wall of Mount Shkhara." },
      { day: "Day 4", title: "Gergeti Trinity Church at Mt. Kazbegi", desc: "Visit the iconic 14th-century monastery standing solitary against the 5,047m volcanic peak of Kazbegi." },
      { day: "Day 5", title: "Qvevri Wine Tasting & Traditional Supra", desc: "Celebrate an unforgettable Georgian supra feast with polyphonic singing and organic amber wine." }
    ]
  },
  {
    id: "amalfi-puglia",
    slug: "amalfi-puglia-italy",
    title: "Amalfi Coast vs Puglia & Polignano a Mare, Italy",
    tagline: "Limestone sea caves, trullo stone architecture, and olive grove masserias at true southern Italian value.",
    vibe: "Beach & Riviera",
    region: "Mediterranean",
    category: "beach",
    originalName: "Amalfi Coast",
    originalCountry: "Italy",
    dupeName: "Puglia & Polignano a Mare",
    dupeCountry: "Italy",
    originalCost: 4600,
    dupeCost: 1750,
    savingsPercent: 62,
    savedAmount: 2850,
    originalCrowdScore: 95,
    dupeCrowdScore: 38,
    rating: 4.96,
    reviewCount: 360,
    coordinates: { lat: 40.9959, lng: 17.2185 },
    originalImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Puglia provides the exact coastal romance of Italy: cliff-diving at Polignano, fairytale white trullo towns in Alberobello, and five-star restored masseria estates with zero coastal congestion.",
    originalDrawbacks: [
      "€300/night baseline for cramped hillside rooms",
      "Extremely narrow, stress-inducing coastal roads with zero parking",
      "Massive tourist crowds waiting hours for basic restaurant tables"
    ],
    dupeHighlights: [
      "Polignano a Mare: Dramatic limestone gorge with aquamarine swimming and cliff restaurants",
      "Valle d'Itria: Idyllic whitewashed hilltop towns (Ostuni, Locorotondo, Cisternino)",
      "Historic luxury Masserias with private pools set among 500-year-old olive trees for $140/night",
      "Handmade orecchiette pasta, creamy burrata, and Primitivo wine at genuine Italian rates"
    ],
    bestTimeToVisit: "May to October (June and September are pure magic)",
    flightHub: "Bari (BRI) or Brindisi (BDS) direct from all European capitals",
    hotelStyle: "Historic Fortified Masserias & Fairytale Trullo Suites",
    suggestedItinerary: [
      { day: "Day 1", title: "Bari Old Town to Polignano Cliffs", desc: "Sample freshly fried panzerotti in Bari, then check into a seaside palazzo in Polignano a Mare." },
      { day: "Day 2", title: "Cala Porto Beach & Sea Cave Boat Tour", desc: "Swim in the iconic pebble cove of Lama Monachile and explore sea caves by wooden boat." },
      { day: "Day 3", title: "The White City of Ostuni & Olive Oil Mill", desc: "Wander through the blinding white alleys of Ostuni and taste cold-pressed extra virgin olive oil." },
      { day: "Day 4", title: "Alberobello Trulli & Locorotondo Wine", desc: "Explore the UNESCO conical stone homes of Alberobello followed by crisp Locorotondo white wine tasting." },
      { day: "Day 5", title: "Torre Guaceto Marine Reserve & Masseria Dinner", desc: "Relax in an untouched coastal nature reserve and conclude with a candlelit 5-course farm feast." }
    ]
  },
  {
    id: "kyoto-kanazawa",
    slug: "kyoto-kanazawa-japan",
    title: "Kyoto vs Kanazawa, Japan",
    tagline: "Geisha tea districts, Edo-era samurai castles, and meditative zen gardens without the selfie crowds.",
    vibe: "Cultural & Historic",
    region: "Asia",
    category: "city",
    originalName: "Kyoto",
    originalCountry: "Japan",
    dupeName: "Kanazawa & Noto",
    dupeCountry: "Japan",
    originalCost: 4500,
    dupeCost: 1890,
    savingsPercent: 58,
    savedAmount: 2610,
    originalCrowdScore: 97,
    dupeCrowdScore: 36,
    rating: 4.95,
    reviewCount: 278,
    coordinates: { lat: 36.5613, lng: 136.6562 },
    originalImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Kanazawa is known as 'Little Kyoto' and possesses Kenroku-en (one of Japan's Top 3 gardens), authentic wooden geisha teahouses, and incredible Sea of Japan seafood.",
    originalDrawbacks: [
      "Ban on photography in Gion due to tourist over-tourism",
      "Shoulder-to-shoulder crowds at Fushimi Inari and Arashiyama bamboo grove",
      "Ryokan prices elevated 300% across peak seasons"
    ],
    dupeHighlights: [
      "Kenroku-en: Ranked among the 3 Great Gardens of Japan, poetic in all 4 seasons",
      "Higashi Chaya: Intact preserved 1820s geisha district with gold leaf craftsmanship",
      "Nagamachi Samurai District: Mud walls and stone alleys where warrior families lived",
      "Omicho Fish Market: World-class fatty tuna, snow crab, and uni bowls for $15"
    ],
    bestTimeToVisit: "March to May (Cherry Blossoms) & October to November (Autumn Foliage)",
    flightHub: "Tokyo (HND/NRT) + 2.5 hr Shinkansen bullet train direct to Kanazawa",
    hotelStyle: "Authentic Onsen Ryokans & Modern Machiya Townhouses",
    suggestedItinerary: [
      { day: "Day 1", title: "Shinkansen Arrival & Higashi Chaya Teahouses", desc: "Take the Hokuriku Shinkansen, wander through lantern-lit teahouse alleys, and sample gold leaf ice cream." },
      { day: "Day 2", title: "Kenroku-en & Kanazawa Castle Grounds", desc: "Experience the serenity of Kenroku-en garden at sunrise, exploring the historic castle grounds." },
      { day: "Day 3", title: "Nagamachi Samurai Houses & Modern Art", desc: "Visit the preserved Nomura Samurai residence followed by the acclaimed 21st Century Museum of Contemporary Art." },
      { day: "Day 4", title: "Shirakawa-go Thatched Village Day Trip", desc: "Take a scenic bus into the misty alpine valley of Shirakawa-go's UNESCO gassho-zukuri farmhouses." },
      { day: "Day 5", title: "Omicho Market Feast & Hot Spring Ryokan", desc: "Indulge in fresh sashimi breakfast and unwind in a private cedar onsen hot spring bath." }
    ]
  },
  {
    id: "maui-azores",
    slug: "maui-hawaii-azores-portugal",
    title: "Maui, Hawaii vs São Miguel, Azores, Portugal",
    tagline: "Volcanic crater lakes, cascading thermal waterfalls, and dramatic ocean cliffs without $500/night resort fees.",
    vibe: "Island Escape",
    region: "Americas",
    category: "nature",
    originalName: "Maui, Hawaii",
    originalCountry: "USA",
    dupeName: "São Miguel, Azores",
    dupeCountry: "Portugal",
    originalCost: 5200,
    dupeCost: 1850,
    savingsPercent: 64,
    savedAmount: 3350,
    originalCrowdScore: 90,
    dupeCrowdScore: 25,
    rating: 4.97,
    reviewCount: 340,
    coordinates: { lat: 37.7412, lng: -25.6756 },
    originalImage: "https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "The Azores has earned the title 'Hawaii of Europe' with dramatic volcanic calderas, natural hot springs, and whale watching at standard European prices.",
    originalDrawbacks: [
      "$400+ per day car rentals and $500 basic hotel rates",
      "Heavily congested Road to Hana with limited parking",
      "Mandatory resort fees and expensive dining taxes"
    ],
    dupeHighlights: [
      "Sete Cidades: Twin crater lakes (one neon blue, one emerald green) viewed from King's Vista",
      "Terra Nostra: Iron-rich natural geothermal swimming pool surrounded by tropical botanical gardens",
      "Europe's only tea plantations at Gorreana with stunning ocean panoramas",
      "World-class sperm whale and dolphin catamaran tours year-round"
    ],
    bestTimeToVisit: "May to October (Lush hydration and warmest swimming conditions)",
    flightHub: "Ponta Delgada (PDL) direct from Boston (4.5 hrs), NYC (5 hrs), or Lisbon (2 hrs)",
    hotelStyle: "Thermal Eco-Boutique Hotels & Historic Quintas",
    suggestedItinerary: [
      { day: "Day 1", title: "Arrival in Ponta Delgada & Coastal Dinner", desc: "Explore the basalt cobblestone marina of Ponta Delgada and feast on freshly caught limpets and Azorean wine." },
      { day: "Day 2", title: "Sete Cidades Crater Hike & Miradouro da Boca", desc: "Hike along the volcanic caldera rim overlooking the legendary blue and green lagoons." },
      { day: "Day 3", title: "Furnas Geothermal Stays & Cozido Feast", desc: "Soak in Terra Nostra's warm thermal baths and taste traditional Cozido stew slow-cooked underground in volcanic steam." },
      { day: "Day 4", title: "Whale Watching & Gorreana Tea Fields", desc: "Board a marine biologist boat to spot resident sperm whales, followed by afternoon tea overlooking ocean tea terraces." },
      { day: "Day 5", title: "Lagoa do Fogo & Caldeira Velha Waterfall", desc: "Bathe under the naturally heated jungle waterfall of Caldeira Velha and hike to wild Lagoa do Fogo beach." }
    ]
  }
];

export const WHY_DUPES_STATS = [
  { value: "64%", label: "Average Trip Cost Saved", desc: "Spend less than half on flights, luxury stays, and farm-to-table dining." },
  { value: "3.4x", label: "Fewer Tourists / Sq Mile", desc: "Zero cruise ship gridlocks, no 4-hour queues, no selfie-stick crowds." },
  { value: "+120%", label: "Google Trends Search Surge", desc: "The fastest growing travel breakout trend recognized worldwide." },
  { value: "100%", label: "Verified Vetted Stays", desc: "Every dupe tested and verified for safety, luxury standard, and authentic hospitality." }
];

export const TESTIMONIALS = [
  {
    author: "Elena Rostova",
    role: "Honeymooner from London",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    quote: "We originally budgeted £5,500 for Positano. Swapped to Ksamil and spent only £1,600 total! Our beachfront villa was brand new, the sea was crystal clear, and the seafood was extraordinary.",
    destination: "Ksamil, Albania (vs Amalfi Coast)",
    savings: "$3,900 Saved"
  },
  {
    author: "Marcus & David",
    role: "Architects from New York",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    quote: "Paros felt like the Greece we fell in love with 20 years ago. No selfie lines, no €600 caldera hotel markups. Just quiet marble alleys, incredible local wine, and warm locals.",
    destination: "Paros, Greece (vs Santorini)",
    savings: "$2,600 Saved"
  },
  {
    author: "Sarah Jenkins",
    role: "Solo Outdoor Traveler",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    quote: "Svaneti in Georgia blew away my expectations compared to Zermatt. Pristine 5,000m glacial peaks, medieval watchtowers, and a week of hiking for less than what 3 days in Switzerland costs.",
    destination: "Svaneti, Georgia (vs Swiss Alps)",
    savings: "$4,180 Saved"
  }
];

export const FAQS = [
  {
    q: "What exactly is a 'Destination Dupe'?",
    a: "A Destination Dupe is an alternative travel location that shares the same geographical beauty, architectural charm, coastal vibes, or cultural richness as a famous tourist hotspot—but with significantly lower prices, fewer crowds, and a more authentic local experience."
  },
  {
    q: "Are Destination Dupes safe to travel to?",
    a: "Yes, absolutely! All our curated dupes (such as Ksamil in Albania, Paros in Greece, Svaneti in Georgia, and the Azores) have exceptionally low crime rates, excellent healthcare systems, welcoming hospitality, and modern infrastructure."
  },
  {
    q: "How are the savings calculated?",
    a: "Savings are based on real-world comparison data for a 7-day stay for two people, factoring in average 4-star boutique accommodation, daily dining and drinks, local transport/car rental, and primary excursion costs during the high-shoulder season."
  },
  {
    q: "How do I book flights and stays for these dupes?",
    a: "Each dupe includes primary flight gateway suggestions and links to vetted boutique stays and curated local packages. You can browse, compare, and reserve directly through our vetted concierge partners."
  }
];
