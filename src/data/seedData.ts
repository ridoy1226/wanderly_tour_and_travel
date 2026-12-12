import {
  Destination,
  TourPackage,
  Booking,
  Enquiry,
  ContactMessage,
  Testimonial,
  TeamMember,
  Subscriber,
  SiteSettings,
  WebsiteContent,
  AdminActivityLog
} from '../types';

export const initialDestinations: Destination[] = [
  {
    id: 'dest-coxs-bazar',
    name: "Cox's Bazar",
    slug: 'coxs-bazar',
    country: 'Bangladesh',
    category: 'Bangladesh',
    tagline: "The world's longest unbroken natural sandy sea beach (120 km)",
    description: "Cox's Bazar is renowned globally for its uninterrupted 120-kilometer golden sand shoreline stretching along the Bay of Bengal. Famous for spectacular sunsets, fresh seafood delicacies, Marine Drive scenic cruises, and luxury beachfront retreats at Inani and Himchari.",
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-10T10:00:00.000Z'
  },
  {
    id: 'dest-sajek-valley',
    name: 'Sajek Valley',
    slug: 'sajek-valley',
    country: 'Bangladesh',
    category: 'Bangladesh',
    tagline: 'The kingdom of clouds in the lush hills of Rangamati',
    description: 'Perched 1,800 feet above sea level, Sajek Valley offers mesmerizing panoramas where white fluffy clouds flow beneath your wooden cottage balcony. Experience indigenous tribal culture, starry night skies at Helipad, and scenic Chander Gari jeep rides.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-12T10:00:00.000Z'
  },
  {
    id: 'dest-saint-martin',
    name: "Saint Martin's Island",
    slug: 'saint-martins-island',
    country: 'Bangladesh',
    category: 'Islands',
    tagline: 'Bangladesh’s only coral paradise with turquoise water and coconut groves',
    description: "Located in the northeastern part of the Bay of Bengal, Saint Martin's Island (Narikel Jinjira) features crystal clear azure waters, rich coral reefs, fresh green coconuts, and Chhera Dwip excursions where the tide recedes to reveal volcanic rock and corals.",
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-15T10:00:00.000Z'
  },
  {
    id: 'dest-sreemangal',
    name: 'Sreemangal & Sylhet',
    slug: 'sreemangal-sylhet',
    country: 'Bangladesh',
    category: 'Bangladesh',
    tagline: 'The tea capital of Bangladesh surrounded by emerald hills and freshwater swamps',
    description: 'Home to the world-famous 7-layer tea at Nilkantha, ancient Lawachara National Park rain forest, and the hauntingly beautiful Ratargul freshwater swamp forest. A tranquil paradise for nature lovers, bird watchers, and wellness seekers.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-18T10:00:00.000Z'
  },
  {
    id: 'dest-sundarbans',
    name: 'Sundarbans Mangrove',
    slug: 'sundarbans',
    country: 'Bangladesh',
    category: 'Bangladesh',
    tagline: "UNESCO World Heritage site and home of the legendary Royal Bengal Tiger",
    description: "The world's largest contiguous halophytic mangrove forest, spanning southern Bangladesh. Navigate deep tidal waterways on private motor cruisers, observe saltwater crocodiles, spotted deer, and hear the call of the wild.",
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-20T10:00:00.000Z'
  },
  {
    id: 'dest-bandarban',
    name: 'Bandarban Hills',
    slug: 'bandarban',
    country: 'Bangladesh',
    category: 'Bangladesh',
    tagline: 'High altitude mountain viewpoints, Nilgiri clouds, and Boga Lake trails',
    description: 'The highest mountain ridges in Bangladesh with breathtaking cloud views from Nilgiri and Nilachal resorts. Visit Golden Temple, navigate Shailopropat waterfall, and immerse in the rich traditions of the Marma and Bawm communities.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    published: true,
    createdAt: '2025-01-22T10:00:00.000Z'
  },
  {
    id: 'dest-maldives',
    name: 'Maldives Overwater Atolls',
    slug: 'maldives',
    country: 'Maldives',
    category: 'Islands',
    tagline: 'Ultra-luxurious overwater villas in private turquoise lagoons',
    description: 'Experience pure paradise with speed-boat airport transfers, infinity pools suspended over transparent marine sanctuaries, manta ray snorkeling, and sunset champagne cruises across Ari and Malé Atolls.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-25T10:00:00.000Z'
  },
  {
    id: 'dest-dubai',
    name: 'Dubai & Desert Dunes',
    slug: 'dubai',
    country: 'United Arab Emirates',
    category: 'Middle East',
    tagline: 'Modern marvels, Burj Khalifa, Arabian desert safari & mega resorts',
    description: 'A striking fusion of futuristic architecture and Bedouin desert heritage. Enjoy 4x4 dune bashing with Arabian barbecue dinners, Burj Khalifa observation deck entry, and the Museum of the Future.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-28T10:00:00.000Z'
  },
  {
    id: 'dest-bali',
    name: 'Bali & Nusa Penida',
    slug: 'bali-indonesia',
    country: 'Indonesia',
    category: 'Asia',
    tagline: 'Island of the Gods, emerald rice terraces, sacred sea temples & manta bays',
    description: 'Bali combines deep spiritual Hindu culture, world-class beach retreats, lush rainforest sanctuaries in Ubud, and dramatic ocean cliffs at Uluwatu. Take a speed boat to Nusa Penida to witness the famous T-Rex shaped Kelingking Beach.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-01-30T10:00:00.000Z'
  },
  {
    id: 'dest-bangkok',
    name: 'Bangkok & Pattaya',
    slug: 'bangkok-thailand',
    country: 'Thailand',
    category: 'Asia',
    tagline: 'Gleaming golden temples, floating markets, river cruises & vibrant nightlife',
    description: 'A sensory wonderland where historic Buddhist shrines coexist with modern luxury shopping malls. Marvel at Wat Arun along the Chao Phraya River, take long-tail boats through Damnoen Saduak floating markets, and relax on Coral Island beaches in Pattaya.',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-02-01T10:00:00.000Z'
  },
  {
    id: 'dest-singapore',
    name: 'Singapore City',
    slug: 'singapore-city',
    country: 'Singapore',
    category: 'Asia',
    tagline: 'Futuristic Supertree Grove, Marina Bay Sands skyline & Sentosa Island',
    description: 'A sparkling green metropolis and global financial hub. Stroll through the climate-controlled Cloud Forest at Gardens by the Bay, ride the Singapore Flyer, experience thrilling rides at Universal Studios Sentosa, and savor street delicacies in Chinatown and Little India.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    published: true,
    createdAt: '2025-02-02T10:00:00.000Z'
  },
  {
    id: 'dest-tokyo',
    name: 'Tokyo & Mount Fuji',
    slug: 'tokyo-japan',
    country: 'Japan',
    category: 'Asia',
    tagline: 'Neon-lit Shibuya, historic Asakusa, cherry blossoms & iconic Fuji views',
    description: 'Immerse yourself in Japan’s captivating blend of ancient traditions and cutting-edge robotics. Explore Senso-ji temple, walk through the buzzing Shibuya crossing, experience high-speed Shinkansen bullet trains, and admire the majestic snow crown of Mount Fuji.',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-02-03T10:00:00.000Z'
  },
  {
    id: 'dest-switzerland',
    name: 'Swiss Alps & Zurich',
    slug: 'swiss-alps-zurich',
    country: 'Switzerland',
    category: 'Europe',
    tagline: 'Majestic snow-capped peaks, Glacier Express rail & crystal mountain lakes',
    description: 'Breathtaking postcard scenery featuring the Jungfrau Top of Europe, Mount Titlis revolving cable cars, lakeside castles in Lucerne, and chocolate tastings in Zurich. The ultimate alpine dream destination for family and couples alike.',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-02-04T10:00:00.000Z'
  },
  {
    id: 'dest-paris',
    name: 'Paris & French Riviera',
    slug: 'paris-france',
    country: 'France',
    category: 'Europe',
    tagline: 'Eiffel Tower elegance, Louvre masterpieces & romantic Seine cruises',
    description: 'The City of Light captivates with world-renowned art museums, grand boulevards, gourmet patisseries, and romantic boat cruises along the Seine River beneath illuminated bridges. Truly a timeless cultural capital.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-02-05T10:00:00.000Z'
  },
  {
    id: 'dest-rome',
    name: 'Rome & Venice',
    slug: 'rome-venice-italy',
    country: 'Italy',
    category: 'Europe',
    tagline: 'Colosseum history, Vatican splendor & dreamy Venetian gondola canals',
    description: 'Walk through thousands of years of living history at the Colosseum, Roman Forum, and Vatican City. Then glide along the romantic waterways of Venice in a traditional wooden gondola past centuries-old Venetian palaces.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    published: true,
    createdAt: '2025-02-06T10:00:00.000Z'
  },
  {
    id: 'dest-istanbul',
    name: 'Istanbul & Cappadocia',
    slug: 'istanbul-cappadocia',
    country: 'Turkey',
    category: 'Middle East',
    tagline: 'Bosphorus straits, Hagia Sophia history & magical hot air balloon valleys',
    description: 'Where Europe meets Asia across the Bosphorus strait. Marvel at the Byzantine dome of Hagia Sophia, explore the underground cities and fairy chimneys of Cappadocia, and take a sunrise hot air balloon flight over honeycombed hills.',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    published: true,
    createdAt: '2025-02-07T10:00:00.000Z'
  },
  {
    id: 'dest-doha',
    name: 'Doha & Katara',
    slug: 'doha-qatar',
    country: 'Qatar',
    category: 'Middle East',
    tagline: 'Museum of Islamic Art, Souq Waqif spice markets & luxury Persian Gulf waterfront',
    description: 'Experience Arabian hospitality at its finest with the pearl-shaped Marina, traditional dhow harbor cruises, Katara Cultural Village amphitheater, and sunset desert safaris where massive singing sand dunes meet the turquoise Inland Sea.',
    image: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    published: true,
    createdAt: '2025-02-08T10:00:00.000Z'
  }
];

export const initialPackages: TourPackage[] = [
  {
    id: 'pkg-coxs-bazar-deluxe',
    name: "Cox's Bazar 4-Day Coastal Escape",
    slug: 'coxs-bazar-4-day-escape',
    destinationId: 'dest-coxs-bazar',
    destinationName: "Cox's Bazar",
    category: 'Beach',
    description: `Indulge in an unforgettable 4-day, 3-night seaside vacation along the pristine Bay of Bengal. Stay at a premier 5-star beachfront resort with ocean-view balconies, private beach loungers, and complimentary buffet breakfasts.

Itinerary Highlights:
• Day 1: Dhaka to Cox's Bazar flight or executive AC coach transfer, resort check-in, sunset walk along Kolatoli Beach, and fresh grilled lobster dinner.
• Day 2: Private open-top Jeep safari along the scenic Marine Drive road to Inani Coral Beach and Himchari National Park waterfalls.
• Day 3: Morning speedboat trip to Moheshkhali Island and Adinath Temple. Afternoon free for beach sports or seaside spa therapies.
• Day 4: Leisurely oceanfront breakfast, souvenir shopping at Burmese Market, and afternoon return transfer to Dhaka.`,
    durationDays: 4,
    durationNights: 3,
    currentPrice: 16500,
    originalPrice: 19500,
    discountPercentage: 15,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 14,
    featured: true,
    published: true,
    inclusions: [
      '3 Nights accommodation in 5-star ocean-view resort',
      'Daily luxury buffet breakfast & 2 gala seafood dinners',
      'Dedicated AC vehicle & open jeep for Marine Drive safari',
      'Speedboat transfer to Moheshkhali Island',
      '24/7 Wanderly certified tour manager and field guide',
      'All toll, parking, and environmental entry permits'
    ],
    exclusions: [
      'Personal laundry, alcoholic beverages & room minibar',
      'Parasailing and motorized watersport rentals'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 14500,
        originalPrice: 17000,
        availableSeats: 24,
        note: "Executive AC Sleeper Coach (Dhaka–Cox's Bazar)",
        itineraryOverview: `Travel comfortably aboard our flagship Executive AC Sleeper Coach from Dhaka to Cox's Bazar with scenic highway stopovers and dedicated resort shuttles.\n\nBy Bus Itinerary Highlights:\n• Night Before / Day 1: 10:30 PM AC Sleeper Bus departure from Arambagh/Kallyanpur terminal with highway dinner break at Cumilla. Morning resort check-in, sunset walk at Kolatoli Beach, and grilled seafood dinner.\n• Day 2: Open-top Jeep safari along the Marine Drive coastal highway to Inani Coral Beach and Himchari waterfalls.\n• Day 3: Morning speedboat trip to Moheshkhali Island and Adinath Temple; afternoon free for beach sports or spa.\n• Day 4: Oceanfront breakfast, Burmese Market shopping, and evening AC Sleeper return coach back to Dhaka.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 16500,
        originalPrice: 19500,
        availableSeats: 14,
        note: "Cox's Bazar Express AC Snigdha / Berth",
        itineraryOverview: `Ride the iconic Cox's Bazar Express non-stop rail corridor from Kamalapur Railway Station straight to the world's longest natural sea beach.\n\nBy Train Itinerary Highlights:\n• Day 1: 10:30 PM Kamalapur Station departure in reserved AC Snigdha/Berth coach with onboard breakfast box; morning arrival at Cox's Bazar iconic oyster-shaped station and private AC resort transfer.\n• Day 2: Private open-top Jeep safari along Marine Drive to Inani Beach and Himchari National Park.\n• Day 3: Morning speedboat excursion to Moheshkhali Island and Adinath Temple; evening seaside barbecue.\n• Day 4: Leisurely oceanfront morning, Burmese Market visit, and 12:30 PM Cox's Bazar Express return train arriving Dhaka by night.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 24500,
        originalPrice: 28500,
        availableSeats: 6,
        note: 'Round-Trip Domestic Flight (DAC–CXB)',
        itineraryOverview: `Save 18+ hours of road travel with fast round-trip domestic flights from Hazrat Shahjalal International Airport directly to Cox's Bazar.\n\nBy Air Itinerary Highlights:\n• Day 1: Morning 9:00 AM flight (DAC–CXB) with VIP airport reception and early 11:00 AM 5-star resort check-in, full afternoon at Sugandha & Kolatoli Beach, and lobster dinner.\n• Day 2: Private open-top Jeep Marine Drive expedition covering Himchari, Inani, and Patuartek sunset point.\n• Day 3: Morning speedboat trip to Moheshkhali Island, afternoon seaside spa, and sunset parasailing options.\n• Day 4: Relaxed oceanfront breakfast, Burmese Market shopping, and late afternoon 4:30 PM return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-01T10:00:00.000Z'
  },
  {
    id: 'pkg-sajek-cloud-valley',
    name: 'Sajek Valley 3-Day Cloud Safari',
    slug: 'sajek-valley-3-day-cloud-safari',
    destinationId: 'dest-sajek-valley',
    destinationName: 'Sajek Valley',
    category: 'Mountain',
    description: `Wake up surrounded by rolling waves of morning clouds touching your wooden balcony in Sajek. A high-altitude eco-resort experience designed for couples and adventurers seeking tranquility.

Itinerary Highlights:
• Day 1: Dhaka to Khagrachhari overnight travel. Morning breakfast at Khagrachhari followed by military convoy Chander Gari 4x4 ride up the scenic mountain road to Sajek. Resort check-in, sunset at Helipad.
• Day 2: Early morning 5:30 AM sunrise viewing above the sea of clouds. Excursion to Konglak Para (the highest peak in Sajek) and Ruilui tribal village. Barbecue dinner under the stars with live acoustic music.
• Day 3: Mountain breakfast, convoy descent to Khagrachhari, visiting Alutila Mysterious Cave and Risang Waterfall before returning to Dhaka.`,
    durationDays: 3,
    durationNights: 2,
    currentPrice: 11500,
    originalPrice: 13500,
    discountPercentage: 15,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 12,
    featured: true,
    published: true,
    inclusions: [
      '2 Nights stay in premium wooden cliff-edge eco resort',
      'Round-trip Chander Gari (4x4 Jeep) for Khagrachhari-Sajek',
      'All meals including authentic bamboo chicken and hill barbecue',
      'Alutila cave torches and entry fees',
      'Military convoy clearance and local guide accompaniment'
    ],
    exclusions: [
      'Dhaka-Khagrachhari bus tickets (optional add-on during booking)',
      'Personal camera permits and tribal handicraft purchases'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 11500,
        originalPrice: 13500,
        availableSeats: 20,
        note: 'AC Coach to Khagrachhari + 4x4 Chander Gari',
        itineraryOverview: `Classic overland hill expedition via overnight AC highway coach to Khagrachhari followed by rugged 4x4 Chander Gari ascent to Sajek.\n\nBy Bus Itinerary Highlights:\n• Night Before / Day 1: 11:00 PM AC Bus departure from Dhaka to Khagrachhari. Fresh breakfast at Khagrachhari town, then 10:00 AM military-escorted 4x4 Chander Gari climb to Sajek Valley. Sunset at Helipad.\n• Day 2: 5:30 AM sunrise above the rolling clouds, Konglak Para peak trek, Ruilui tribal village walk, and starlit bamboo chicken BBQ.\n• Day 3: Morning cloud view, descent to Khagrachhari visiting Alutila Cave & Risang Waterfall, and overnight AC Coach back to Dhaka.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 13200,
        originalPrice: 15500,
        availableSeats: 12,
        note: 'AC Intercity Train to Chattogram + 4x4 Jeep',
        itineraryOverview: `Combine comfortable overnight intercity rail travel to Chattogram with a scenic morning mountain jeep ascent into Sajek Valley.\n\nBy Train Itinerary Highlights:\n• Day 1: Overnight Turna / Chattogram Mail AC train from Kamalapur Station to Chattogram. Morning private 4x4 transfer via Fatikchhari–Khagrachhari mountain pass to join the Sajek convoy.\n• Day 2: Sunrise above the cloud sea, guided hike to Konglak Para summit, Ruilui Para cultural walk, and evening hill acoustic bonfire.\n• Day 3: Convoy descent visiting Alutila Cave & Risang Waterfall, transfer back to Chattogram station for evening Intercity AC Train to Dhaka.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 20500,
        originalPrice: 23500,
        availableSeats: 5,
        note: 'Flight to Chattogram + Private 4x4 Jeep',
        itineraryOverview: `Fast-track mountain escape flying into Chattogram Airport with private 4x4 jeep transfer straight into the misty peaks of Sajek.\n\nBy Air Itinerary Highlights:\n• Day 1: Morning flight Dhaka to Chattogram (CGP), immediate pickup by dedicated private 4x4 Land Cruiser/Jeep via Khagrachhari to Sajek afternoon convoy. Sunset at Sajek Helipad.\n• Day 2: Sunrise above the clouds, private guided Konglak Para summit trek, and cliffside eco-resort bonfire dinner.\n• Day 3: Morning cloud views, Alutila Cave & Risang Waterfall excursion, and private transfer to Chattogram Airport for evening flight back to Dhaka.`
      }
    ],
    createdAt: '2025-02-02T10:00:00.000Z'
  },
  {
    id: 'pkg-saint-martin-coral',
    name: 'Saint Martin Coral Island Escape',
    slug: 'saint-martin-coral-island-escape',
    destinationId: 'dest-saint-martin',
    destinationName: "Saint Martin's Island",
    category: 'Beach',
    description: `Cruise aboard a high-speed luxury ocean liner across the Bay of Bengal to Bangladesh's singular coral wonderland. Enjoy endless coconut groves, crystal turquoise waves, and fresh Rupchanda fish fry under swaying palm trees.

Itinerary Highlights:
• Day 1: Cruise boarding from Cox's Bazar or Teknaf to Saint Martin. Resort check-in, cycling tour around the island, and sunset bonfire on West Beach.
• Day 2: Morning engine boat journey to Chhera Dwip, the southernmost coral strip of Bangladesh. Snorkeling among coral reefs and tasting sweet King Coconuts.
• Day 3: Beach relaxation, seafood lunch, and afternoon return luxury cruise back to the mainland.`,
    durationDays: 3,
    durationNights: 2,
    currentPrice: 14000,
    originalPrice: 16000,
    discountPercentage: 12,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 18,
    featured: true,
    published: true,
    inclusions: [
      'Round-trip luxury cruise ship tickets (Executive Class)',
      '2 Nights beachfront eco-cottage stay',
      'All meals with fresh catches of the day & barbecue night',
      'Boat trip to Chhera Dwip with snorkeling gear',
      'Dedicated Wanderly tour escort on the island'
    ],
    exclusions: [
      'Scuba diving certifications and jet ski rentals'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 14000,
        originalPrice: 16000,
        availableSeats: 26,
        note: 'AC Sleeper Coach + Luxury Cruise Ship',
        itineraryOverview: `Direct AC Sleeper Coach from Dhaka to the Teknaf/Cox's Bazar cruise pier paired with Executive Class ship boarding to Saint Martin's Island.\n\nBy Bus Itinerary Highlights:\n• Day 1: Overnight AC Sleeper Bus directly to ship terminal, morning Executive Class cruise boarding across the Bay of Bengal, beachfront cottage check-in, and West Beach sunset bonfire.\n• Day 2: Morning engine boat trip to Chhera Dwip coral strip, snorkeling, and fresh grilled Rupchanda seafood feast.\n• Day 3: Island cycling tour, coconut grove leisure, return cruise ship to pier, and evening AC Sleeper Coach to Dhaka.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 15800,
        originalPrice: 18000,
        availableSeats: 14,
        note: "Cox's Bazar Express AC + Luxury Cruise Ship",
        itineraryOverview: `Smooth rail journey aboard the Cox's Bazar Express followed by dedicated pier transfer and Executive Class cruise liner to Narikel Jinjira.\n\nBy Train Itinerary Highlights:\n• Day 1: Overnight AC Snigdha train from Kamalapur to Cox's Bazar, breakfast shuttle to cruise pier, and scenic 3-hour Bay of Bengal cruise to Saint Martin.\n• Day 2: Full-day Chhera Dwip coral island exploration with snorkeling gear, sweet coconut tasting, and beach BBQ.\n• Day 3: Morning beach walk, return cruise to mainland, and Cox's Bazar Express AC rail journey back to Dhaka.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 23500,
        originalPrice: 26500,
        availableSeats: 7,
        note: 'Domestic Flight to CXB + Luxury Cruise Ship',
        itineraryOverview: `Arrive rested via morning domestic flight to Cox's Bazar with VIP transfer straight onto our luxury ocean liner to Saint Martin's Island.\n\nBy Air Itinerary Highlights:\n• Day 1: Morning flight Dhaka to Cox's Bazar, private pier shuttle to board Karnaphuli/Bay One luxury cruise, afternoon island cottage check-in, and sunset beach bonfire.\n• Day 2: Chhera Dwip volcanic coral excursion, reef snorkeling, and fresh ocean-to-table lobster & Rupchanda dinner.\n• Day 3: Relaxed morning lagoon swim, return cruise to Cox's Bazar, and evening return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-03T10:00:00.000Z'
  },
  {
    id: 'pkg-sundarbans-wildlife',
    name: 'Sundarbans Royal Bengal Safari Cruise',
    slug: 'sundarbans-royal-bengal-cruise',
    destinationId: 'dest-sundarbans',
    destinationName: 'Sundarbans Mangrove',
    category: 'Adventure',
    description: `An immersive 4-day wildlife expedition deep inside the world's largest mangrove forest aboard an air-conditioned river vessel. Accompanied by armed forest guards and naturalist guides.

Itinerary Highlights:
• Day 1: Khulna/Mongla boarding, river navigation to Harbaria eco-tourism centre, wooden boardwalk trail into tiger habitat.
• Day 2: Kotka wildlife sanctuary, watchtower wildlife spotting (spotted deer, wild boars), and silent morning rowing boat canal cruise.
• Day 3: Kochikhali deep forest trail, Jamtola sea beach walk, and nighttime river anchored stargazing.
• Day 4: Karamjal crocodile and turtle breeding center visit, return cruise to Mongla port.`,
    durationDays: 4,
    durationNights: 3,
    currentPrice: 22000,
    originalPrice: 25000,
    discountPercentage: 12,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 10,
    featured: true,
    published: true,
    inclusions: [
      '3 Nights accommodation aboard private cruise ship with twin cabins',
      'Forest department revenue, entry permits & armed forest guard fees',
      'All buffet meals prepared freshly on board by executive chefs',
      'Silent rowboat canal safaris through narrow tiger creeks',
      'Expert wildlife naturalist and experienced ship crew'
    ],
    exclusions: [
      'Commercial video camera fees levied by Bangladesh Forest Dept'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 20500,
        originalPrice: 23500,
        availableSeats: 18,
        note: 'AC Coach to Khulna + Private River Vessel',
        itineraryOverview: `Overland AC Coach via Padma Bridge directly to Khulna river port to embark on a 4-day deep mangrove wildlife safari cruise.\n\nBy Bus Itinerary Highlights:\n• Day 1: Early morning 6:00 AM AC Coach crossing the Padma Bridge to Khulna Jailkhana Ghat; ship boarding, breakfast on deck, and cruise to Harbaria eco-trail.\n• Day 2: Kotka wildlife sanctuary watchtower, tiger creek rowboat safari, and spotted deer meadows.\n• Day 3: Kochikhali forest walk, Jamtola beach sunset, and river-anchored stargazing.\n• Day 4: Karamjal crocodile & deer center visit, disembark at Khulna, and evening Padma Bridge AC Coach return to Dhaka.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 22000,
        originalPrice: 25000,
        availableSeats: 10,
        note: 'Sundarban Express AC + Private River Vessel',
        itineraryOverview: `Scenic rail journey on the Sundarban Express AC across the Jamuna/Padma corridor to Khulna Station before boarding our twin-cabin river cruiser.\n\nBy Train Itinerary Highlights:\n• Day 1: Morning/overnight Sundarban Express AC Chair/Berth arrival at Khulna Railway Station, transfer to cruise jetty, and sail toward Harbaria Mangrove Station.\n• Day 2: Kotka wildlife sanctuary exploration and silent morning paddle-boat creek expedition.\n• Day 3: Kochikhali deep forest trails, Jamtola sea beach walk, and chef-prepared river deck BBQ.\n• Day 4: Karamjal mangrove boardwalk, disembark at Khulna port, and Sundarban Express AC return to Dhaka.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 29500,
        originalPrice: 33500,
        availableSeats: 4,
        note: 'Flight to Jashore + Transfer + River Vessel',
        itineraryOverview: `Quick 40-minute flight from Dhaka to Jashore followed by private AC SUV transfer to Khulna/Mongla jetty for effortless boarding.\n\nBy Air Itinerary Highlights:\n• Day 1: Morning flight Dhaka to Jashore (JSR), private executive SUV directly to vessel boarding pier, and immediate river sail to Harbaria tiger habitat.\n• Day 2: Kotka sanctuary watchtower wildlife spotting and narrow tidal canal canoe ride.\n• Day 3: Kochikhali trail and Jamtola coastal walk with full onboard gourmet dining.\n• Day 4: Karamjal breeding center tour, private SUV return to Jashore Airport, and afternoon flight back to Dhaka.`
      }
    ],
    createdAt: '2025-02-04T10:00:00.000Z'
  },
  {
    id: 'pkg-sreemangal-tea',
    name: 'Sreemangal Tea Estates & Rainforest Retreat',
    slug: 'sreemangal-tea-estates-rainforest',
    destinationId: 'dest-sreemangal',
    destinationName: 'Sreemangal & Sylhet',
    category: 'Culture',
    description: `Immerse in the emerald serenity of rolling tea plantations, ancient Lawachara National Park rain forest, and freshwater swamp forests.

Itinerary Highlights:
• Day 1: Morning train or AC car drive to Sreemangal. Check-in at tea garden boutique resort, afternoon walk inside Grand Sultan tea trails, 7-color tea tasting.
• Day 2: Early morning trek through Lawachara National Park spotting endangered Hoolock Gibbons. Afternoon boat tour of Baikka Beel bird sanctuary.
• Day 3: Day excursion to Ratargul Swamp Forest boat cruise and Jaflong stone collection river, return to Dhaka.`,
    durationDays: 3,
    durationNights: 2,
    currentPrice: 9500,
    originalPrice: 11000,
    discountPercentage: 14,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 16,
    featured: false,
    published: true,
    inclusions: [
      '2 Nights resort stay nestled within private tea estates',
      'AC private transport for all sightseeing routes',
      'Lawachara National Park naturalist guide',
      'Country boat hire at Ratargul Freshwater Swamp Forest',
      'Daily breakfast and traditional Sylheti dinners'
    ],
    exclusions: [
      'Personal shopping and tea leaf packet souvenirs'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 8500,
        originalPrice: 10000,
        availableSeats: 22,
        note: 'AC Highway Coach + Tea Trail Transfers',
        itineraryOverview: `Budget-friendly AC Highway Coach from Dhaka straight into the emerald tea valleys of Sreemangal with local jeep sightseeing.\n\nBy Bus Itinerary Highlights:\n• Day 1: 7:00 AM AC Coach departure from Sayedabad/Arambagh to Sreemangal. Resort check-in, afternoon tea garden walk, and Nilkantha 7-layer tea tasting.\n• Day 2: Early morning Lawachara National Park rainforest trek, Madhabpur Lake visit, and Baikka Beel bird sanctuary.\n• Day 3: Full-day excursion to Ratargul Freshwater Swamp Forest and Jaflong, returning to Dhaka via evening AC Coach.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 9500,
        originalPrice: 11000,
        availableSeats: 16,
        note: 'Parabat / Upaban Express AC Chair',
        itineraryOverview: `The quintessential Bangladesh rail experience gliding past misty haor wetlands and emerald tea hills aboard the Parabat/Kalni Express.\n\nBy Train Itinerary Highlights:\n• Day 1: 6:20 AM Parabat Express AC Snigdha departure from Kamalapur Station through scenic tea-bridge viaducts. Noon check-in at tea boutique resort and 7-color tea tasting.\n• Day 2: Guided Lawachara Rainforest trek spotting Hoolock Gibbons and Baikka Beel sunset boat tour.\n• Day 3: Ratargul Swamp Forest country boat ride and Sylhet shrine/tea estate stop before boarding Upaban/Kalni Express back to Dhaka.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 16500,
        originalPrice: 19000,
        availableSeats: 6,
        note: 'Flight to Sylhet (ZYL) + Private AC Car',
        itineraryOverview: `Fly from Dhaka to Sylhet Osmani International Airport in 45 minutes with private chauffeur-driven AC SUV access across Ratargul and Sreemangal.\n\nBy Air Itinerary Highlights:\n• Day 1: Morning flight DAC–ZYL, private AC SUV transfer directly to Ratargul Swamp Forest boat cruise and Lalakhal emerald river before checking into Sreemangal tea resort.\n• Day 2: Early morning Lawachara rainforest wildlife walk, Madhabpur Lake, and Nilkantha 7-color tea tasting.\n• Day 3: Relaxed tea plantation morning, Baikka Beel wetland excursion, and private transfer to Sylhet Airport for evening flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-05T10:00:00.000Z'
  },
  {
    id: 'pkg-maldives-luxury',
    name: 'Maldives 5-Star Ocean Villa Escape',
    slug: 'maldives-ocean-villa-escape',
    destinationId: 'dest-maldives',
    destinationName: 'Maldives Overwater Atolls',
    category: 'Beach',
    description: `A dream honeymoon and luxury getaway featuring a private villa suspended directly above crystalline turquoise lagoons with stairs into the sea.

Itinerary Highlights:
• Day 1: Arrival at Velana International Airport (Malé), scenic speedboat transfer to private island resort, check-in to overwater bungalow.
• Day 2: Snorkeling with manta rays and sea turtles around house reef, afternoon infinity pool relaxation.
• Day 3: Private island sandbank picnic, sunset dolphin watching cruise, 4-course beach dining.
• Day 4: Full-day spa and water sports, candlelit dinner over the ocean.
• Day 5: Farewell buffet breakfast, speedboat airport transfer for return flight to Dhaka.`,
    durationDays: 5,
    durationNights: 4,
    currentPrice: 145000,
    originalPrice: 165000,
    discountPercentage: 12,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 6,
    featured: true,
    published: true,
    inclusions: [
      '4 Nights in Luxury Overwater Villa with ocean plunge pool',
      'All-Inclusive meal plan (Breakfast, Lunch, Gourmet Dinner & Drinks)',
      'Return airport speed-boat or seaplane transfers',
      'Guided coral reef snorkeling equipment & kayak access',
      'Complimentary sunset dolphin cruise for two'
    ],
    exclusions: [
      'International flights (can be bundled upon request)'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 145000,
        originalPrice: 165000,
        availableSeats: 10,
        note: "Land & Speedboat Shuttle (Excl. Int'l Flight)",
        itineraryOverview: `Malé-arrival Land & Speedboat Package designed for travelers arranging their own airfare, featuring scheduled island shuttle transfers.\n\nBy Bus / Land Shuttle Itinerary Highlights:\n• Day 1: Meet & greet at Velana (Malé) arrival pier, scheduled AC terminal shuttle & speedboat transfer to private atoll resort overwater villa.\n• Day 2: Guided house-reef snorkeling with manta rays and infinity pool leisure.\n• Day 3: Sandbank picnic excursion and sunset dolphin cruise.\n• Day 4: Oceanfront spa & candlelit seafood dinner.\n• Day 5: Farewell breakfast and scheduled speedboat shuttle back to Malé pier.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 158000,
        originalPrice: 178000,
        availableSeats: 8,
        note: 'Regional Rail Transit + Island Speedboat',
        itineraryOverview: `Flexible Island Hopping & Express Marine Transit package with multi-atoll ferry links and resort speedboat transfers.\n\nBy Train / Express Transit Itinerary Highlights:\n• Day 1: Express pier transfer from Malé + scenic multi-island ferry cruise across North & South Malé Atolls to your luxury overwater villa.\n• Day 2: Coral reef snorkeling safari and sea turtle sanctuary visit.\n• Day 3: Island-hopping excursion to local Maldivian craft village + sunset dolphin cruise.\n• Day 4: Full-day overwater relaxation and 4-course private deck dinner.\n• Day 5: Express speedboat transfer back to Velana terminal.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 215000,
        originalPrice: 242000,
        availableSeats: 5,
        note: 'Round-Trip Airfare (DAC–MLE) + Seaplane',
        itineraryOverview: `Complete door-to-lagoon luxury package including round-trip flights from Dhaka and breathtaking low-altitude Maldivian Seaplane transfer.\n\nBy Air + Seaplane Itinerary Highlights:\n• Day 1: Dhaka international flight arrival at Malé, private VIP seaplane lounge access, and panoramic seaplane flight landing directly at your overwater villa lagoon.\n• Day 2: Manta ray snorkeling expedition and lagoon kayaking.\n• Day 3: Private sandbank champagne picnic and sunset dolphin cruise.\n• Day 4: Overwater couples spa & starlit ocean dining.\n• Day 5: Seaplane departure back to Malé for evening return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-06T10:00:00.000Z'
  },
  {
    id: 'pkg-dubai-city-glamour',
    name: 'Dubai Skyline & Red Dunes 5-Day City Escape',
    slug: 'dubai-skyline-5-day-city-escape',
    destinationId: 'dest-dubai',
    destinationName: 'Dubai & Desert Dunes',
    category: 'City',
    description: `Experience the dazzling urban glamour and desert thrill of Dubai. Stand atop the world at Burj Khalifa, cruise along the illuminated Marina skyscrapers, and conquer golden Arabian dunes in 4x4 land cruisers.

Itinerary Highlights:
• Day 1: Arrival at Dubai International Airport (DXB), executive chauffeur transfer to 4-star city center hotel, evening Dubai Marina luxury Dhow dinner cruise.
• Day 2: Half-day guided Dubai City Tour visiting Dubai Frame, Museum of the Future, Jumeirah Mosque, and Burj Al Arab photo stop.
• Day 3: Fast-track entry to Burj Khalifa 124th Floor Observatory at sunset, followed by Dubai Mall musical fountain show and shopping.
• Day 4: Afternoon 4x4 desert safari adventure with red dune bashing, sandboarding, camel rides, and Arabic BBQ feast with Tanoura dance shows.
• Day 5: Souk Madinat Jumeirah stroll, gold & spice souks shopping, and private airport transfer for return flight to Dhaka.`,
    durationDays: 5,
    durationNights: 4,
    currentPrice: 85000,
    originalPrice: 98000,
    discountPercentage: 13,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 12,
    featured: true,
    published: true,
    inclusions: [
      '4 Nights in 4-star city center hotel with daily buffet breakfast',
      "Burj Khalifa 124th floor 'At The Top' fast-track ticket",
      '4x4 Desert Safari with dune bashing, camel riding & BBQ buffet',
      'Marina luxury Dhow cruise dinner with live entertainment',
      'Round-trip airport & excursion private AC transfers',
      'English & Bengali speaking on-ground tour coordination'
    ],
    exclusions: [
      'UAE tourist visa fee (can be processed upon request)',
      'Tourism Dirham tax paid directly at hotel reception'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 85000,
        originalPrice: 98000,
        availableSeats: 16,
        note: 'Land Package + Executive City AC Coach',
        itineraryOverview: `Dubai Land & Executive Touring Coach package covering all city sightseeing, Burj Khalifa, and desert safari via luxury AC coach.\n\nBy Bus / Coach Itinerary Highlights:\n• Day 1: Dubai airport hotel-coach pickup, Downtown check-in, and evening Marina Dhow dinner cruise.\n• Day 2: Executive AC Hop-on/Guided Coach tour of Dubai Frame, Museum of the Future, Palm Jumeirah & Burj Al Arab.\n• Day 3: Burj Khalifa 124th floor sunset pass and Dubai Mall musical fountain.\n• Day 4: Afternoon 4x4 red-dune desert safari with Arabian BBQ and live shows.\n• Day 5: Gold & Spice Souks coach transfer and airport drop-off.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 94000,
        originalPrice: 108000,
        availableSeats: 12,
        note: 'Inter-Emirate Rail & Metro Pass + Transfers',
        itineraryOverview: `Explore futuristic Dubai & Abu Dhabi using Gold-Class Dubai Metro, Palm Monorail, and guided express transfers.\n\nBy Train / Rail Pass Itinerary Highlights:\n• Day 1: DXB arrival + Gold-Class Metro transfer to Sheikh Zayed Road hotel, evening Marina Dhow cruise.\n• Day 2: Scenic Palm Jumeirah Monorail ride to Atlantis, Dubai Frame & Old Dubai Al Fahidi metro circuit.\n• Day 3: Direct metro access to Dubai Mall & Burj Khalifa 124th Floor Observatory.\n• Day 4: Afternoon 4x4 Desert Safari expedition with camel rides and BBQ dinner.\n• Day 5: Abu Dhabi Grand Mosque express rail/shuttle visit or Souk shopping before departure.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 145000,
        originalPrice: 165000,
        availableSeats: 8,
        note: 'Round-Trip Airfare (DAC–DXB) Included',
        itineraryOverview: `All-inclusive Dhaka–Dubai return airfare package with private chauffeur airport pickups and seamless luxury sightseeing.\n\nBy Air Itinerary Highlights:\n• Day 1: Direct Emirates/Biman flight Dhaka to Dubai (DXB), VIP chauffeur transfer to 4-star hotel, and Marina Dhow cruise dinner.\n• Day 2: Private SUV city tour of Museum of the Future, Dubai Frame, and Jumeirah beachfront.\n• Day 3: Fast-track Burj Khalifa 124th floor sunset entry and Dubai Mall fountain evening.\n• Day 4: Private 4x4 red-dune safari with falconry, sandboarding, and Bedouin camp BBQ.\n• Day 5: Morning shopping at Gold Souk and direct chauffeur drop-off for return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-07T10:00:00.000Z'
  },
  {
    id: 'pkg-bangkok-pattaya-city',
    name: 'Bangkok & Pattaya 5-Day Grand City Explorer',
    slug: 'bangkok-pattaya-5-day-city-explorer',
    destinationId: 'dest-bangkok',
    destinationName: 'Bangkok & Pattaya',
    category: 'City',
    description: `The ultimate Southeast Asian city holiday combining Bangkok’s shimmering gilded temples and megamalls with Pattaya’s coastal excitement.

Itinerary Highlights:
• Day 1: Suvarnabhumi Airport arrival, direct private transfer to Pattaya coastal resort, evening Alcazar Cabaret VIP show.
• Day 2: Speedboat excursion to Coral Island (Koh Larn) with glass-bottom boat coral viewing and seafood lunch, evening walk along Pattaya beach.
• Day 3: Transfer to Bangkok via Gems Gallery and Tiger Park, hotel check-in, evening Chao Phraya Princess luxury dinner cruise.
• Day 4: Guided morning city tour of Grand Palace, Wat Pho (Reclining Buddha), and Wat Arun. Afternoon shopping at Siam Paragon, CentralWorld & MBK.
• Day 5: Morning visit to Chatuchak Weekend Market or Pratunam clothes bazaar, followed by transfer to airport for Dhaka flight.`,
    durationDays: 5,
    durationNights: 4,
    currentPrice: 58000,
    originalPrice: 68000,
    discountPercentage: 15,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 16,
    featured: true,
    published: true,
    inclusions: [
      '2 Nights in Pattaya 4-star resort + 2 Nights in Bangkok 4-star city hotel',
      'Daily international buffet breakfast',
      'Chao Phraya River luxury dinner cruise with live band',
      'Coral Island speedboat transfer with seafood lunch',
      'Grand Palace and Wat Pho temple guided tour with entry tickets',
      'All inter-city and airport private AC transfers'
    ],
    exclusions: [
      'Thailand e-visa or visa on arrival fee',
      'Watersports activities (parasailing, sea walking) on Coral Island'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 58000,
        originalPrice: 68000,
        availableSeats: 20,
        note: 'Land Package + VIP Inter-City AC Coach',
        itineraryOverview: `Thailand Land & VIP Inter-City Coach package featuring smooth Bangkok–Pattaya highway transfers and guided group excursions.\n\nBy Bus / Coach Itinerary Highlights:\n• Day 1: Bangkok airport group coach transfer directly to Pattaya resort; evening Alcazar Cabaret VIP show.\n• Day 2: Coral Island speedboat trip with seafood lunch and Pattaya Walking Street exploration.\n• Day 3: VIP AC Coach back to Bangkok stopping at Gems Gallery; evening Chao Phraya Princess dinner cruise.\n• Day 4: AC Coach temple tour of Grand Palace, Wat Pho & Wat Arun + Siam shopping.\n• Day 5: Pratunam/Chatuchak bazaar visit and scheduled airport coach transfer.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 64000,
        originalPrice: 74000,
        availableSeats: 14,
        note: 'Express Rail + Bangkok BTS Skytrain Pass',
        itineraryOverview: `Beat Bangkok traffic with the Airport Rail Link, Eastern Line coastal rail to Pattaya, and unlimited BTS Skytrain Rabbit Card access.\n\nBy Train / Skytrain Itinerary Highlights:\n• Day 1: Scenic Eastern Rail / Express shuttle to Pattaya beach resort and Alcazar show.\n• Day 2: Coral Island speedboat tour with coral-reef glass-bottom boat viewing.\n• Day 3: Transfer to central Bangkok hotel near BTS Asok/Siam; evening Chao Phraya River cruise.\n• Day 4: BTS Skytrain + Chao Phraya Express Boat hop between Wat Arun, Grand Palace, and IconSiam.\n• Day 5: Terminal 21 / Chatuchak Skytrain market tour and Airport Rail Link transfer.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 96000,
        originalPrice: 110000,
        availableSeats: 8,
        note: 'Round-Trip Airfare (DAC–BKK) Included',
        itineraryOverview: `Hassle-free Dhaka–Bangkok round-trip flight package with private SUV airport transfers, Coral Island yacht/speedboat, and Chao Phraya cruise.\n\nBy Air Itinerary Highlights:\n• Day 1: Direct flight Dhaka to Suvarnabhumi (BKK), private SUV straight to Pattaya 4-star resort, and VIP Alcazar Cabaret show.\n• Day 2: Coral Island speedboat day trip with gourmet seafood lunch.\n• Day 3: Private highway transfer to Bangkok downtown hotel and Chao Phraya Princess dinner cruise.\n• Day 4: Private guided tour of Grand Palace & Wat Pho + Siam Paragon luxury shopping.\n• Day 5: Morning market excursion and private airport transfer for return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-08T10:00:00.000Z'
  },
  {
    id: 'pkg-singapore-city-break',
    name: 'Singapore Marvels 4-Day Futuristic City Break',
    slug: 'singapore-marvels-4-day-city-break',
    destinationId: 'dest-singapore',
    destinationName: 'Singapore City',
    category: 'City',
    description: `Discover Asia's garden city of tomorrow. From the towering Supertree Grove and indoor mist waterfall at Gardens by the Bay to the entertainment wonderland of Sentosa Island.

Itinerary Highlights:
• Day 1: Changi Airport arrival, admiring the Jewel Rain Vortex, hotel check-in, sunset at Marina Bay Sands SkyPark Observatory deck.
• Day 2: Half-day Singapore City Tour including Merlion Park, Thian Hock Keng Temple, and Little India. Afternoon entry to Gardens by the Bay Flower Dome and Cloud Forest.
• Day 3: Full-day Sentosa Island adventure with cable car pass, Madame Tussauds, and S.E.A. Aquarium or Universal Studios Singapore.
• Day 4: Orchard Road shopping, Clarke Quay riverside stroll, and private transfer to Changi for return flight.`,
    durationDays: 4,
    durationNights: 3,
    currentPrice: 72000,
    originalPrice: 82000,
    discountPercentage: 12,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 10,
    featured: true,
    published: true,
    inclusions: [
      '3 Nights in 4-star centrally located Singapore hotel',
      'Daily international breakfast',
      'Marina Bay Sands SkyPark observation deck ticket',
      'Gardens by the Bay double conservatories (Flower Dome & Cloud Forest)',
      'Sentosa cable car pass and island entry tickets',
      'Round-trip Changi Airport private transfers'
    ],
    exclusions: [
      'Singapore entry visa fee',
      'Universal Studios Singapore one-day pass upgrade'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 72000,
        originalPrice: 82000,
        availableSeats: 14,
        note: 'Land Package + City Coach Sightseeing',
        itineraryOverview: `Singapore Land & City Coach Discovery covering Merlion Park, Gardens by the Bay, and Sentosa via guided AC touring coach.\n\nBy Bus / Coach Itinerary Highlights:\n• Day 1: Changi coach transfer, hotel check-in, and Marina Bay Sands SkyPark sunset.\n• Day 2: Morning panoramic city coach tour (Merlion, Little India, Chinatown) + Gardens by the Bay Cloud Forest.\n• Day 3: Coach & Cable Car excursion to Sentosa Island, Madame Tussauds & S.E.A. Aquarium.\n• Day 4: Orchard Road leisure and Changi Airport coach drop-off.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 78000,
        originalPrice: 88000,
        availableSeats: 12,
        note: 'Unlimited MRT Rail & Sentosa Express Pass',
        itineraryOverview: `Experience Singapore's world-class driverless MRT network, Sentosa Express Monorail, and Cable Car SkyPass.\n\nBy Train / MRT Itinerary Highlights:\n• Day 1: Jewel Changi Rain Vortex visit + Changi MRT express into Marina Bay hotel and SkyPark deck.\n• Day 2: Direct Bayfront MRT access to Gardens by the Bay Flower Dome, Cloud Forest & Spectra light show.\n• Day 3: HarbourFront MRT + Sentosa Express Monorail & Cable Car adventure at Sentosa Island.\n• Day 4: Orchard MRT shopping, Clarke Quay river walk, and direct MRT return to Changi Terminal.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 118000,
        originalPrice: 132000,
        availableSeats: 7,
        note: 'Round-Trip Airfare (DAC–SIN) Included',
        itineraryOverview: `All-inclusive Dhaka–Singapore return airfare package with private Changi Airport chauffeur and priority attraction entries.\n\nBy Air Itinerary Highlights:\n• Day 1: Direct flight Dhaka to Singapore (SIN), private airport pickup after Jewel Rain Vortex photos, and Marina Bay Sands SkyPark sunset.\n• Day 2: Private guided city highlights & Gardens by the Bay double conservatory admission.\n• Day 3: Full-day Sentosa Island cable car + S.E.A. Aquarium or Universal Studios upgrade.\n• Day 4: Orchard Road shopping and private chauffeur transfer to Changi for return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-09T10:00:00.000Z'
  },
  {
    id: 'pkg-istanbul-city-discovery',
    name: 'Istanbul Two Continents 5-Day Historic City Tour',
    slug: 'istanbul-two-continents-5-day-city-tour',
    destinationId: 'dest-istanbul',
    destinationName: 'Istanbul & Cappadocia',
    category: 'City',
    description: `Walk through Roman, Byzantine, and Ottoman history where the East meets the West. Sail between Europe and Asia on the Bosphorus and bargain in the world’s oldest covered market.

Itinerary Highlights:
• Day 1: Istanbul Airport arrival, VIP transfer to Sultanahmet historic district hotel, orientation walk around Hippodrome square.
• Day 2: Full-day Old City heritage tour: Hagia Sophia, Blue Mosque, Topkapi Palace, and Basilica Cistern.
• Day 3: Private Bosphorus strait boat cruise viewing Ottoman summer palaces, Spice Bazaar walk, and Galata Tower climb.
• Day 4: Grand Bazaar shopping exploration (over 4,000 shops), Taksim Square, and Istiklal Street historic tram ride with Turkish coffee tasting.
• Day 5: Morning breakfast with traditional simit and Turkish kaymak, airport transfer for departure.`,
    durationDays: 5,
    durationNights: 4,
    currentPrice: 89000,
    originalPrice: 105000,
    discountPercentage: 15,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 14,
    featured: false,
    published: true,
    inclusions: [
      '4 Nights in 4-star boutique hotel in Sultanahmet historic quarter',
      'Daily Turkish breakfast buffet',
      'Hagia Sophia, Topkapi Palace, and Basilica Cistern museum admissions',
      'Private 2-hour Bosphorus strait sightseeing cruise',
      'Licensed English-speaking historian guide',
      'Airport round-trip private AC transfers'
    ],
    exclusions: [
      'Turkey e-visa fee',
      'Optional Cappadocia day-trip flight extension'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 89000,
        originalPrice: 105000,
        availableSeats: 18,
        note: 'Land Package + Luxury Touring Coach',
        itineraryOverview: `Istanbul Land & Luxury Coach Tour exploring Sultanahmet, Ottoman palaces, and the Bosphorus shoreline by private touring coach.\n\nBy Bus / Coach Itinerary Highlights:\n• Day 1: Istanbul Airport shuttle to Sultanahmet boutique hotel and Hippodrome walk.\n• Day 2: Guided coach tour of Hagia Sophia, Blue Mosque, Topkapi Palace & Basilica Cistern.\n• Day 3: Private 2-hour Bosphorus boat cruise + Spice Bazaar and Galata Tower.\n• Day 4: Grand Bazaar shopping + Taksim Square & Istiklal Avenue.\n• Day 5: Turkish breakfast and airport coach drop-off.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 98000,
        originalPrice: 114000,
        availableSeats: 11,
        note: 'Turkish High-Speed Rail & Historic Tram Pass',
        itineraryOverview: `Ride Istanbul's iconic red Nostalgic Tram, T1 Old City Tramway, and Marmaray undersea transcontinental tunnel connecting Europe & Asia.\n\nBy Train / Rail Itinerary Highlights:\n• Day 1: Rail transit from Istanbul to Sultanahmet historic quarter.\n• Day 2: T1 Historic Tram hopping across Hagia Sophia, Topkapi Palace & Sultanahmet.\n• Day 3: Undersea Marmaray rail crossing from Europe to Asian Uskudar + Bosphorus boat cruise.\n• Day 4: Istiklal Street Nostalgic Tram ride, Galata Tower & Grand Bazaar walk.\n• Day 5: Traditional Turkish kahvalti breakfast and airport rail/shuttle return.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 162000,
        originalPrice: 185000,
        availableSeats: 6,
        note: 'Round-Trip Airfare (DAC–IST) Included',
        itineraryOverview: `Complete Turkish Airlines / Emirates airfare-included journey from Dhaka to Istanbul with VIP airport chauffeur & private historian guide.\n\nBy Air Itinerary Highlights:\n• Day 1: Flight arrival at Istanbul Airport (IST), VIP Mercedes transfer to Sultanahmet hotel.\n• Day 2: Full-day private historian tour of Hagia Sophia, Blue Mosque & Topkapi Palace.\n• Day 3: Private Bosphorus strait cruise between two continents + Spice Bazaar.\n• Day 4: Grand Bazaar, Taksim & Galata rooftop tea experience.\n• Day 5: Private airport transfer for return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-10T10:00:00.000Z'
  },
  {
    id: 'pkg-paris-city-lights',
    name: 'Parisian Elegance 5-Day City of Light Journey',
    slug: 'parisian-elegance-5-day-city-journey',
    destinationId: 'dest-paris',
    destinationName: 'Paris & French Riviera',
    category: 'City',
    description: `Immerse in timeless romance, grand boulevards, world-class gastronomy, and legendary art masterpieces in the heart of Europe.

Itinerary Highlights:
• Day 1: Paris Charles de Gaulle Airport arrival, private Mercedes transfer to 4-star central hotel, evening stroll along Champs-Élysées.
• Day 2: Priority summit access to the Eiffel Tower, followed by 1-hour scenic Seine River cruise passing Notre-Dame and Musée d'Orsay.
• Day 3: Guided Louvre Museum tour seeing the Mona Lisa and Venus de Milo. Afternoon bohemian walk through Montmartre and Sacré-Cœur Basilica.
• Day 4: Excursion to the opulent Palace of Versailles and royal Hall of Mirrors. Evening gourmet French dinner in Saint-Germain-des-Prés.
• Day 5: French bakery croissant breakfast, souvenir shopping at Galeries Lafayette, and airport return transfer.`,
    durationDays: 5,
    durationNights: 4,
    currentPrice: 138000,
    originalPrice: 158000,
    discountPercentage: 13,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 8,
    featured: true,
    published: true,
    inclusions: [
      '4 Nights in 4-star hotel in central Paris with Parisian breakfast',
      'Skip-the-line Eiffel Tower summit elevator ticket',
      'Louvre Museum priority entrance with audio guide',
      'Bateaux Parisiens Seine River panoramic cruise pass',
      'Palace of Versailles passport ticket with gardens access',
      'Private airport round-trip airport transfers'
    ],
    exclusions: [
      'Schengen visa processing fees and flights',
      'City tourist lodging tax'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 138000,
        originalPrice: 158000,
        availableSeats: 16,
        note: 'Land Package + Paris Executive Touring Coach',
        itineraryOverview: `Paris Land & Executive Touring Coach package covering Paris landmarks and Versailles with panoramic open-view city transfers.\n\nBy Bus / Coach Itinerary Highlights:\n• Day 1: Paris coach arrival transfer, Champs-Élysées evening walk.\n• Day 2: Priority Eiffel Tower summit access & Seine River cruise.\n• Day 3: Louvre Museum tour + Montmartre & Sacré-Cœur sightseeing coach.\n• Day 4: Full-day Palace of Versailles coach excursion & Saint-Germain dinner.\n• Day 5: Parisian croissant morning, Galeries Lafayette shopping, and airport coach transfer.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 152000,
        originalPrice: 174000,
        availableSeats: 10,
        note: 'TGV High-Speed Rail & Metro Pass Included',
        itineraryOverview: `Glide across Paris and Versailles with RER Express Rail, TGV regional links, and unlimited Paris Metro Visite Pass.\n\nBy Train / Rail Itinerary Highlights:\n• Day 1: RER B Express transfer into Gare du Nord / central Paris hotel & Champs-Élysées stroll.\n• Day 2: Eiffel Tower priority summit ticket + Bateaux Parisiens Seine River cruise.\n• Day 3: Metro access to Louvre Museum and funicular rail climb up Montmartre Hill.\n• Day 4: RER C Royal Line excursion directly to Château de Versailles Palace & Gardens.\n• Day 5: Morning patisserie breakfast and direct rail transfer to airport.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 235000,
        originalPrice: 265000,
        availableSeats: 5,
        note: 'Round-Trip Airfare (DAC–CDG) Included',
        itineraryOverview: `Full-service Dhaka–Paris return airfare package with private Mercedes airport chauffeur and skip-the-line monument tickets.\n\nBy Air Itinerary Highlights:\n• Day 1: International flight arrival at Paris CDG, private Mercedes transfer to 4-star central hotel.\n• Day 2: Priority Eiffel Tower summit + candlelit Seine River cruise.\n• Day 3: Guided Louvre Museum masterpieces tour & bohemian Montmartre walk.\n• Day 4: Private chauffeur trip to Palace of Versailles & gourmet French dinner.\n• Day 5: Galeries Lafayette shopping and private chauffeur drop-off for return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-11T10:00:00.000Z'
  },
  {
    id: 'pkg-bali-tropical',
    name: 'Bali Ubud & Nusa Penida 6-Day Island Paradise',
    slug: 'bali-ubud-nusa-penida-6-day',
    destinationId: 'dest-bali',
    destinationName: 'Bali & Nusa Penida',
    category: 'Adventure',
    description: `Tropical rainforest villas, sacred monkey forests, terraced rice fields, and dramatic turquoise sea cliffs in magical Indonesia.

Itinerary Highlights:
• Day 1: Denpasar Airport arrival, traditional flower garland welcome, transfer to Ubud jungle pool villa.
• Day 2: Ubud cultural tour: Sacred Monkey Forest, Tegallalang Rice Terraces, and thrilling Bali Jungle Swing photo session.
• Day 3: Kintamani Mount Batur volcano viewpoint, coffee plantation tasting, and Tegenungan Waterfall swim.
• Day 4: Full-day speedboat adventure to Nusa Penida Island: Kelingking T-Rex Beach, Broken Beach, and Angel's Billabong natural infinity pool.
• Day 5: Transfer to Seminyak beach resort, afternoon at leisure, sunset seafood dinner on the sand at Jimbaran Bay.
• Day 6: Balinese massage, souvenir market shopping, and airport transfer.`,
    durationDays: 6,
    durationNights: 5,
    currentPrice: 79000,
    originalPrice: 92000,
    discountPercentage: 14,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 10,
    featured: true,
    published: true,
    inclusions: [
      '3 Nights in Ubud Jungle Villa + 2 Nights in Seminyak Beachfront Resort',
      'Daily tropical breakfast & Jimbaran sunset seafood dinner',
      'Nusa Penida west island speed boat day-tour with snorkeling gear',
      'Bali jungle swing ticket & rice terrace entry fees',
      'Private air-conditioned car with English-speaking Balinese driver-guide',
      'All airport & inter-hotel transfers'
    ],
    exclusions: [
      'Indonesia visa on arrival fee',
      'Personal spa and shopping expenses'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 79000,
        originalPrice: 92000,
        availableSeats: 16,
        note: 'Land Package + Private AC Coach / Van',
        itineraryOverview: `Bali Land & Private AC Minibus package covering Ubud rainforest villas, volcano viewpoints, and Nusa Penida island ferry.\n\nBy Bus / Minibus Itinerary Highlights:\n• Day 1: Denpasar pickup by private AC van to Ubud jungle pool villa.\n• Day 2: Monkey Forest, Tegallalang Rice Terraces & Bali Jungle Swing.\n• Day 3: Mount Batur Kintamani volcano & Tegenungan Waterfall tour.\n• Day 4: Speedboat expedition to Nusa Penida Kelingking & Broken Beach.\n• Day 5: Transfer to Seminyak resort + Jimbaran Bay seafood sunset dinner.\n• Day 6: Balinese spa & market tour before departure.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 86000,
        originalPrice: 99000,
        availableSeats: 10,
        note: 'Regional Express Rail + Island Ferry',
        itineraryOverview: `Extended Java–Bali overland rail & ferry scenic route pairing Yogyakarta/Surabaya express rail links with Bali's tropical island sanctuaries.\n\nBy Train + Ferry Itinerary Highlights:\n• Day 1: Express scenic rail arrival + Bali strait ferry crossing to Ubud resort.\n• Day 2: Ubud Sacred Monkey Forest, Tegallalang terraces, and Jungle Swing.\n• Day 3: Kintamani crater vista, Luwak coffee tasting, and waterfall swim.\n• Day 4: Full-day Nusa Penida speedboat snorkeling excursion.\n• Day 5: Seminyak beach leisure and Jimbaran sand-side dinner.\n• Day 6: Morning massage and transfer to terminal.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 134000,
        originalPrice: 152000,
        availableSeats: 6,
        note: 'Round-Trip Airfare (DAC–DPS) Included',
        itineraryOverview: `All-inclusive Dhaka–Bali round-trip airfare package with private airport flower-garland welcome and dedicated driver-guide.\n\nBy Air Itinerary Highlights:\n• Day 1: Flight arrival at Ngurah Rai Airport (DPS), private VIP transfer to Ubud villa.\n• Day 2: Ubud cultural tour, Tegallalang terraces & Bali Jungle Swing.\n• Day 3: Kintamani Mount Batur volcano and Tegenungan Waterfall.\n• Day 4: Speedboat adventure to Nusa Penida Island.\n• Day 5: Seminyak beach resort & Jimbaran Bay sunset seafood dinner.\n• Day 6: Balinese spa and private chauffeur drop-off for return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-12T10:00:00.000Z'
  },
  {
    id: 'pkg-swiss-alps',
    name: 'Switzerland Glacier & Alpine Lakes 6-Day Scenic Rail Tour',
    slug: 'switzerland-glacier-alpine-lakes-6-day',
    destinationId: 'dest-switzerland',
    destinationName: 'Swiss Alps & Zurich',
    category: 'Mountain',
    description: `Ride world-famous Swiss trains through emerald valleys, snow-clad glaciers, and alpine villages straight out of a fairy tale.

Itinerary Highlights:
• Day 1: Zurich Airport arrival, Swiss Rail transfer to picturesque Lucerne, lakefront evening walk across Chapel Bridge.
• Day 2: Excursion to Mount Titlis on the world's first revolving cable car Rotair, walking through the Glacier Cave and Cliff Walk suspension bridge.
• Day 3: GoldenPass panoramic scenic train journey from Lucerne to Interlaken between Lake Brienz and Lake Thun.
• Day 4: High-altitude railway ascent to Jungfraujoch – Top of Europe at 3,454 meters with panoramic views of the Aletsch Glacier.
• Day 5: Scenic return train to Zurich, shopping along Bahnhofstrasse, and Swiss chocolate making workshop.
• Day 6: Farewell Swiss breakfast and airport transfer.`,
    durationDays: 6,
    durationNights: 5,
    currentPrice: 185000,
    originalPrice: 210000,
    discountPercentage: 12,
    currency: 'BDT',
    mainImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    availableSeats: 8,
    featured: true,
    published: true,
    inclusions: [
      '5 Nights accommodation in 4-star alpine chalets and hotels with breakfast',
      'Swiss Travel Pass (First Class) for unlimited scenic train, bus & boat rides',
      'Mount Titlis revolving cable car & ice flyer pass',
      'Jungfraujoch – Top of Europe cogwheel railway ticket',
      'Lucerne panoramic lake boat cruise',
      'All local city visitor taxes included'
    ],
    exclusions: [
      'Schengen visa fees and international air tickets',
      'Ski gear rentals or extreme snow sports'
    ],
    transportOptions: [
      {
        mode: 'bus',
        label: 'By Bus',
        price: 185000,
        originalPrice: 210000,
        availableSeats: 14,
        note: 'Land Package + Alpine Panorama Coach',
        itineraryOverview: `Swiss Alpine Land & Luxury Panorama Coach tour connecting Zurich, Lucerne, Engelberg, and Interlaken mountain passes.\n\nBy Bus / Coach Itinerary Highlights:\n• Day 1: Zurich coach arrival & transfer to Lucerne Chapel Bridge.\n• Day 2: Panorama coach to Engelberg + Mount Titlis Rotair cable car.\n• Day 3: Brünig Mountain Pass coach drive to Interlaken.\n• Day 4: Jungfraujoch Top of Europe excursion + Lauterbrunnen Valley waterfalls.\n• Day 5: Return coach to Zurich, Bahnhofstrasse & Lindt chocolate museum.\n• Day 6: Swiss breakfast and airport coach drop-off.`
      },
      {
        mode: 'train',
        label: 'By Train',
        price: 205000,
        originalPrice: 232000,
        availableSeats: 9,
        note: '1st-Class Swiss Glacier Express Rail Pass',
        itineraryOverview: `The quintessential First-Class Swiss Travel Pass experience riding panoramic GoldenPass & Jungfrau cogwheel alpine trains.\n\nBy Train Itinerary Highlights:\n• Day 1: Zurich Airport SBB rail straight to Lucerne lakeside hotel.\n• Day 2: Engelberg rail + Mount Titlis Rotair revolving cable car & Cliff Walk.\n• Day 3: First-Class GoldenPass Express panoramic train from Lucerne to Interlaken.\n• Day 4: High-altitude cogwheel railway ascent to Jungfraujoch (3,454m Top of Europe).\n• Day 5: Scenic Intercity rail to Zurich + Swiss chocolate workshop.\n• Day 6: Direct SBB airport rail transfer.`
      },
      {
        mode: 'air',
        label: 'By Air',
        price: 295000,
        originalPrice: 330000,
        availableSeats: 4,
        note: 'Round-Trip Airfare (DAC–ZRH) + Rail Pass',
        itineraryOverview: `Complete Dhaka–Zurich return airfare + First-Class Swiss Travel Pass for seamless air-to-glacier exploration.\n\nBy Air Itinerary Highlights:\n• Day 1: Flight arrival at Zurich (ZRH), First-Class rail transfer to Lucerne.\n• Day 2: Mount Titlis revolving Rotair cable car & Glacier Cave.\n• Day 3: GoldenPass scenic rail journey across alpine lakes to Interlaken.\n• Day 4: Jungfraujoch Top of Europe summit cogwheel railway.\n• Day 5: Return rail to Zurich & chocolate workshop.\n• Day 6: Zurich Airport return flight to Dhaka.`
      }
    ],
    createdAt: '2025-02-13T10:00:00.000Z'
  }
];

export const initialBookings: Booking[] = [
  {
    id: 'book-1001',
    bookingReference: 'WND-2025-8831',
    userId: 'user-rahman',
    customerName: 'Tariqur Rahman',
    customerEmail: 'tariq.rahman@gmail.com',
    customerPhone: '+880 1712 345678',
    packageId: 'pkg-coxs-bazar-deluxe',
    packageName: "Cox's Bazar 4-Day Coastal Escape",
    travelDate: '2025-03-22',
    transportMode: 'train',
    transportLabel: 'By Train',
    numberOfAdults: 2,
    numberOfChildren: 1,
    unitPrice: 16500,
    totalPrice: 44550,
    currency: 'BDT',
    specialRequests: 'Ocean view room requested on upper floor. Baby cot if available.',
    status: 'confirmed',
    createdAt: '2025-02-14T08:30:00.000Z'
  },
  {
    id: 'book-1002',
    bookingReference: 'WND-2025-9120',
    userId: 'user-fatima',
    customerName: 'Dr. Fatima Akter',
    customerEmail: 'dr.fatima@squarehosp.com',
    customerPhone: '+880 1819 987654',
    packageId: 'pkg-sajek-cloud-valley',
    packageName: 'Sajek Valley 3-Day Cloud Safari',
    travelDate: '2025-03-28',
    transportMode: 'bus',
    transportLabel: 'By Bus',
    numberOfAdults: 2,
    numberOfChildren: 0,
    unitPrice: 11500,
    totalPrice: 23000,
    currency: 'BDT',
    specialRequests: 'Cliffside corner balcony cottage preferred.',
    status: 'pending',
    createdAt: '2025-02-16T14:20:00.000Z'
  },
  {
    id: 'book-1003',
    bookingReference: 'WND-2025-7742',
    userId: 'user-arif',
    customerName: 'Arif Hossain',
    customerEmail: 'arif.hossain@fintech.bd',
    customerPhone: '+880 1911 556677',
    packageId: 'pkg-sundarbans-wildlife',
    packageName: 'Sundarbans Royal Bengal Safari Cruise',
    travelDate: '2025-04-10',
    transportMode: 'train',
    transportLabel: 'By Train',
    numberOfAdults: 4,
    numberOfChildren: 0,
    unitPrice: 22000,
    totalPrice: 88000,
    currency: 'BDT',
    specialRequests: 'Upper deck cabins adjacent to each other.',
    status: 'confirmed',
    createdAt: '2025-02-18T11:15:00.000Z'
  }
];

export const initialEnquiries: Enquiry[] = [
  {
    id: 'enq-501',
    packageId: 'pkg-saint-martin-coral',
    packageName: 'Saint Martin Coral Island Escape',
    customerName: 'Sabrina Chowdhury',
    email: 'sabrina.c@northsouth.edu',
    phone: '+880 1680 123456',
    numberOfTravelers: 6,
    preferredDate: '2025-04-05',
    transportMode: 'bus',
    estimatedUnitPrice: 14000,
    note: 'We are a university alumni group of 6. Can we get group pricing and private boat arrangements to Chhera Dwip?',
    status: 'in-progress',
    createdAt: '2025-02-15T09:00:00.000Z'
  },
  {
    id: 'enq-502',
    packageId: 'pkg-maldives-luxury',
    packageName: 'Maldives 5-Star Ocean Villa Escape',
    customerName: 'Mahmudul Hasan',
    email: 'm.hasan@telecom.bd',
    phone: '+880 1711 889900',
    numberOfTravelers: 2,
    preferredDate: '2025-05-15',
    transportMode: 'air',
    estimatedUnitPrice: 215000,
    note: 'Honeymoon trip inquiry. Would like quotes with business class flights included from Dhaka.',
    status: 'new',
    createdAt: '2025-02-17T16:45:00.000Z'
  }
];

export const initialContactMessages: ContactMessage[] = [
  {
    id: 'msg-301',
    fullName: 'Kamrul Ahsan',
    email: 'kamrul.ahsan@gmail.com',
    phone: '+880 1715 001122',
    subject: 'Corporate Annual Retreat for 40 executives',
    message: 'Hello Wanderly team, we are planning a 3-day corporate conference retreat for 40 directors in Coxs Bazar this upcoming May. Please share corporate package options with conference hall facilities.',
    read: false,
    status: 'new',
    createdAt: '2025-02-17T10:12:00.000Z'
  },
  {
    id: 'msg-302',
    fullName: 'Nusrat Jahan',
    email: 'nusrat.jahan@yahoo.com',
    phone: '+880 1817 334455',
    subject: 'Family customized tour to Sylhet',
    message: 'Can you arrange a customized wheelchair-accessible vehicle for an elderly family member travelling to Sreemangal and Ratargul?',
    read: true,
    status: 'replied',
    createdAt: '2025-02-12T15:30:00.000Z'
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-201',
    customerName: 'Farhana Ahmed',
    customerTitle: 'Senior Architect, Dhaka',
    customerPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    reviewText: 'Wanderly curated our 4-day Cox\'s Bazar luxury trip with zero friction. The Marine Drive open jeep safari and oceanfront resort booking were top notch. Transparent BDT pricing made everything stress-free!',
    approved: true,
    createdAt: '2025-01-20T12:00:00.000Z'
  },
  {
    id: 'test-202',
    customerName: 'Tanvir Hossain',
    customerTitle: 'Software Engineering Director',
    customerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    reviewText: 'Our Sajek Valley cloud tour was like a dream. Staying at the cliffside eco-cottage with clouds literally floating into our balcony in the morning was magical. The local guide was very professional.',
    approved: true,
    createdAt: '2025-01-28T14:30:00.000Z'
  },
  {
    id: 'test-203',
    customerName: 'Anika & Shuvo',
    customerTitle: 'Honeymoon Couple',
    customerPhoto: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    reviewText: 'Booked the Maldives overwater villa through Wanderly. Seamless speedboat coordination, wonderful resort hospitality, and round-the-clock WhatsApp support from their Gulshan team.',
    approved: true,
    createdAt: '2025-02-05T09:15:00.000Z'
  }
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Sayed Al-Amin',
    designation: 'Founder & Managing Director',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: '14+ years pioneering experiential ecotourism across Bangladesh, passionate about sustainable community-based travel.',
    order: 1,
    createdAt: '2025-01-01T00:00:00.000Z'
  },
  {
    id: 'tm-2',
    name: 'Nuzhat Tabassum',
    designation: 'Head of Customer Experience',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Dedicated to hospitality excellence, ensuring every traveler gets tailored assistance from booking to return.',
    order: 2,
    createdAt: '2025-01-01T00:00:00.000Z'
  },
  {
    id: 'tm-3',
    name: 'Rezaul Karim',
    designation: 'Lead Field Expeditions Guide',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    bio: 'Certified wilderness first-aid responder with over 200 expeditions led across Sajek, Sundarbans, and Bandarban.',
    order: 3,
    createdAt: '2025-01-01T00:00:00.000Z'
  }
];

export const initialSubscribers: Subscriber[] = [
  { id: 'sub-1', email: 'traveler.bd@gmail.com', status: 'active', subscribedAt: '2025-01-15T10:00:00.000Z' },
  { id: 'sub-2', email: 'wanderlust.dhaka@yahoo.com', status: 'active', subscribedAt: '2025-01-22T14:30:00.000Z' },
  { id: 'sub-3', email: 'holiday.seeker@fintech.bd', status: 'active', subscribedAt: '2025-02-01T09:20:00.000Z' }
];

export const initialSiteSettings: SiteSettings = {
  siteName: 'Wanderly Travel Co.',
  tagline: 'Curated Journeys & Honest Pricing across Bangladesh and Worldwide',
  phone: '+880 1700 987654',
  whatsapp: '+880 1700 987654',
  email: 'contact@wanderly.com.bd',
  officeAddress: 'Level 8, Navana Tower, Gulshan-1 Circle, Dhaka-1212, Bangladesh',
  workingHours: 'Sunday – Thursday: 9:00 AM – 8:00 PM | Friday – Saturday: 10:00 AM – 6:00 PM',
  currency: 'BDT',
  updatedAt: '2025-02-01T00:00:00.000Z'
};

export const initialWebsiteContent: WebsiteContent = {
  heroHeading: 'Discover Authentic Adventures with Wanderly',
  heroSubheading: 'Handpicked tours, honest BDT prices, and memories that last across Cox\'s Bazar, Sajek, Saint Martin, and beyond.',
  heroBgImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80',
  aboutStory: `Founded in Dhaka in 2021, Wanderly Travel Co. was born from a singular conviction: travel in Bangladesh should be transparent, safe, and deeply inspiring.

We noticed that travelers frequently dealt with hidden charges, vague itinerary promises, and inconsistent hotel standards. We set out to change this paradigm by building direct contracts with top beachfront resorts, training certified local guides, and providing honest all-inclusive pricing denominated in Bangladeshi Taka (৳).

Today, over 12,000 satisfied travelers have explored Cox's Bazar, Sajek Valley, Saint Martin's Island, Sundarbans, and global getaways under our care.`,
  termsAndConditions: `1. Booking Deposit & Confirmation:
All booking requests submitted online are verified by our Dhaka operations center. Once hotel allotments and seat availability are secured, your booking status updates to Confirmed.

2. Child Policy:
Children aged 3–10 receive a 30% discount on the adult package rate when accompanied by at least two adults. Infants under 3 travel complimentary without separate bed or seat.

3. Payment Terms:
No credit card details are required to submit an initial reservation request. Payment can be settled via bKash, Nagad, Visa, Mastercard, or bank transfer upon confirmation.`,
  cancellationPolicy: `1. Full Refund (100%):
Cancellations made 15 days or more prior to the designated travel departure date receive a 100% full refund with zero cancellation fees.

2. Partial Refund (50%):
Cancellations made between 7 and 14 days prior to departure receive a 50% refund after deducting non-refundable resort deposits.

3. Last-Minute Cancellation (Non-refundable):
Cancellations made within 6 days of departure are non-refundable, though dates may be rescheduled depending on resort availability.`,
  updatedAt: '2025-02-01T00:00:00.000Z'
};

export const initialAdminLogs: AdminActivityLog[] = [
  {
    id: 'log-1',
    adminId: 'admin-wanderly-super',
    adminEmail: 'admin@wanderly.com.bd',
    action: 'SYSTEM_INITIALIZE',
    targetCollection: 'system',
    details: 'Initial database bootstrap completed with default packages and destinations.',
    timestamp: '2025-02-01T00:00:00.000Z'
  },
  {
    id: 'log-2',
    adminId: 'admin-wanderly-super',
    adminEmail: 'admin@wanderly.com.bd',
    action: 'PACKAGE_PUBLISH',
    targetCollection: 'packages',
    targetId: 'pkg-coxs-bazar-deluxe',
    details: 'Published Coxs Bazar 4-Day Coastal Escape package at 16,500 BDT.',
    timestamp: '2025-02-01T01:00:00.000Z'
  }
];
