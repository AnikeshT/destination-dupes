export interface DupeDestination {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  vibe: "Beach & Riviera" | "Alpine & Lakes" | "Island Escape" | "Cultural & Historic" | "Exotic Tropical";
  region: "Europe" | "Asia" | "Americas" | "Mediterranean";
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
    id: "amalfi-ksamil",
    slug: "amalfi-coast-ksamil-albania",
    title: "Amalfi Coast vs Ksamil & The Albanian Riviera",
    tagline: "Turquoise bays and pastel cliffside villages at a fraction of Italian prices.",
    vibe: "Beach & Riviera",
    region: "Europe",
    originalName: "Amalfi Coast",
    originalCountry: "Italy",
    dupeName: "Ksamil & Sarandë",
    dupeCountry: "Albania",
    originalCost: 4850,
    dupeCost: 1350,
    savingsPercent: 72,
    savedAmount: 3500,
    originalCrowdScore: 96,
    dupeCrowdScore: 28,
    rating: 4.94,
    reviewCount: 382,
    originalImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80"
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
    id: "swiss-alps-slovenia",
    slug: "swiss-alps-julian-alps-slovenia",
    title: "Swiss Alps vs Julian Alps & Lake Bohinj, Slovenia",
    tagline: "Dramatic jagged limestone peaks, glacial emerald lakes, and alpine chalets at 1/3 the Swiss cost.",
    vibe: "Alpine & Lakes",
    region: "Europe",
    originalName: "Zermatt & Swiss Alps",
    originalCountry: "Switzerland",
    dupeName: "Julian Alps & Lake Bohinj",
    dupeCountry: "Slovenia",
    originalCost: 5600,
    dupeCost: 1800,
    savingsPercent: 68,
    savedAmount: 3800,
    originalCrowdScore: 92,
    dupeCrowdScore: 30,
    rating: 4.98,
    reviewCount: 295,
    originalImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Triglav National Park gives you untouched emerald rivers, dramatic mountain passes, and alpine cable cars with none of Switzerland's CHF 35 fondues.",
    originalDrawbacks: [
      "$45 simple lunches and $120 daily train passes",
      "Crowded viewpoint platforms at Matterhorn and Jungfrau",
      "Overly commercialized alpine luxury resort atmospheres"
    ],
    dupeHighlights: [
      "Lake Bohinj: Wild, tranquil glacial lake surrounded by sheer Julian Alps cliffs",
      "Soča River Valley: Electric-turquoise whitewater rafting and canyoning",
      "Vršič Pass: 50 thrilling hairpin alpine bends with World War I historical trails",
      "Cosy wooden mountain chalets with private saunas for under $120/night"
    ],
    bestTimeToVisit: "June to October for hiking; December to March for skiing",
    flightHub: "Ljubljana (LJU) or Venice (VCE) + 1.5 hr scenic drive",
    hotelStyle: "Eco-Lodge Chalets, Glamping Domes & Alpine Spa Resorts",
    suggestedItinerary: [
      { day: "Day 1", title: "Arrival in Ljubljana to Lake Bohinj", desc: "Pick up your rental car, drive through alpine valleys, and check into a lakeside chalet with mountain views." },
      { day: "Day 2", title: "Savica Waterfall & Vogel Cable Car", desc: "Ascend to Mt. Vogel (1,535m) for panoramic Julian Alps views, followed by a hike to Savica falls." },
      { day: "Day 3", title: "Soča Valley Emerald Adventure", desc: "Cross the historic Vršič Pass into the crystal Soča valley for kayaking and wine tasting in Goriška Brda." },
      { day: "Day 4", title: "Lake Bled Castle & Traditional Pletna Boat", desc: "Row to the pilgrimage island church at Lake Bled and taste famous Bled cream cake without the weekend crowds." },
      { day: "Day 5", title: "Triglav Seven Lakes Valley Trek", desc: "A guided day hike into the protected wilderness of Triglav National Park." }
    ]
  },
  {
    id: "bali-phu-quoc",
    slug: "bali-phu-quoc-vietnam",
    title: "Bali vs Phu Quoc & Con Dao, Vietnam",
    tagline: "Pristine white sand beaches, luxury pool villas, and lush rainforests without Canggu traffic.",
    vibe: "Exotic Tropical",
    region: "Asia",
    originalName: "Bali",
    originalCountry: "Indonesia",
    dupeName: "Phu Quoc & Con Dao",
    dupeCountry: "Vietnam",
    originalCost: 3900,
    dupeCost: 1380,
    savingsPercent: 65,
    savedAmount: 2520,
    originalCrowdScore: 94,
    dupeCrowdScore: 32,
    rating: 4.92,
    reviewCount: 310,
    originalImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    dupeImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    ],
    whyDupeWins: "Phu Quoc gives you five-star private pool beachfront villas for $120/night, world-class seafood night markets, and 30-day visa-free entry.",
    originalDrawbacks: [
      "2-hour traffic jams between Seminyak and Ubud",
      "Overdeveloped beaches with beach club noise pollution",
      "Recent tourist taxes and rising resort surcharges"
    ],
    dupeHighlights: [
      "Sao Beach & Starfish Beach: powdery snow-white sand and crystal warm water",
      "World's longest over-sea cable car to Hon Thom Pineapple Island",
      "Night seafood market with giant king prawns, crab, and lemongrass hotpot for $12",
      "30-day visa-free exemption for all international tourists"
    ],
    bestTimeToVisit: "November to April (Dry, sunny, glassy calm seas)",
    flightHub: "Phu Quoc International Airport (PQC) direct from Bangkok, Seoul, or HCMC",
    hotelStyle: "5-Star Beachfront Pool Villas & Luxury Eco-Resorts",
    suggestedItinerary: [
      { day: "Day 1", title: "Private Beachfront Villa Check-in", desc: "Settle into your private pool villa on Ong Lang beach and catch the dramatic pink sunset." },
      { day: "Day 2", title: "An Thoi Archipelago Island Hopping", desc: "Private speedboat tour to May Rut island for coral reef snorkeling and BBQ seafood." },
      { day: "Day 3", title: "Hon Thom Cable Car & Starfish Beach", desc: "Glide 8km over emerald sea on the cable car, followed by swimming alongside wild red starfish." },
      { day: "Day 4", title: "Pepper Farms & Duong Dong Night Market", desc: "Explore organic black pepper plantations and sample street delicacies at the vibrant night market." },
      { day: "Day 5", title: "Con Dao Excursion & Turtle Sanctuary", desc: "Take a short scenic hopper flight to Con Dao national marine park for wild sea turtle watching." }
    ]
  },
  {
    id: "kyoto-kanazawa",
    slug: "kyoto-kanazawa-tainan",
    title: "Kyoto vs Kanazawa & Tainan, Japan & Taiwan",
    tagline: "Geisha tea districts, Edo-era samurai castles, and meditative zen gardens without the selfie crowds.",
    vibe: "Cultural & Historic",
    region: "Asia",
    originalName: "Kyoto",
    originalCountry: "Japan",
    dupeName: "Kanazawa & Tainan",
    dupeCountry: "Japan / Taiwan",
    originalCost: 4500,
    dupeCost: 1890,
    savingsPercent: 58,
    savedAmount: 2610,
    originalCrowdScore: 97,
    dupeCrowdScore: 36,
    rating: 4.95,
    reviewCount: 278,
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
  { value: "+120%", label: "Google Trends Search Surge", desc: "The fastest growing travel trend recognized worldwide." },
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
    quote: "Lake Bohinj in Slovenia blew away my expectations compared to Zermatt. Pristine glacial water, soaring peaks, and a week of hiking for less than what 3 days in Switzerland costs.",
    destination: "Julian Alps, Slovenia (vs Swiss Alps)",
    savings: "$3,800 Saved"
  }
];

export const FAQS = [
  {
    q: "What exactly is a 'Destination Dupe'?",
    a: "A Destination Dupe is an alternative travel location that shares the same geographical beauty, architectural charm, coastal vibes, or cultural richness as a famous tourist hotspot—but with significantly lower prices, fewer crowds, and a more authentic local experience."
  },
  {
    q: "Are Destination Dupes safe to travel to?",
    a: "Yes, absolutely! All our curated dupes (such as Ksamil in Albania, Paros in Greece, Slovenia's Julian Alps, and the Azores) have exceptionally low crime rates, excellent healthcare systems, welcoming hospitality, and modern infrastructure."
  },
  {
    q: "How are the savings calculated?",
    a: "Savings are based on real-world comparison data for a 7-day stay for two people, factoring in average 4-star boutique accommodation, daily dining and drinks, local transport/car rental, and primary excursion costs during the high-shoulder season."
  },
  {
    q: "How do I book flights and stays for these dupes?",
    a: "Each dupe includes primary flight gateway suggestions and links to vetted boutique stays and curated local packages. You can browse, compare, and reserve directly through our vetted affiliate partners."
  }
];
