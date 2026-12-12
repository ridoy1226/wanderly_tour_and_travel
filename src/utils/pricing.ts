import { TourPackage, TransportOption, TravelMode } from '../types';

export const TRAVEL_MODE_LABELS: Record<TravelMode, string> = {
  bus: 'By Bus',
  train: 'By Train',
  air: 'By Air',
};

export const TRAVEL_MODE_SHORT_LABELS: Record<TravelMode, string> = {
  bus: 'Bus',
  train: 'Train',
  air: 'Air',
};

function roundToHundred(amount: number): number {
  return Math.max(500, Math.round(amount / 100) * 100);
}

export function getDefaultSeatsForMode(baseSeats: number, mode: TravelMode): number {
  const safeBase = Math.max(4, Number(baseSeats) || 12);
  if (mode === 'bus') return safeBase + 6;
  if (mode === 'train') return safeBase;
  return Math.max(4, Math.round(safeBase * 0.55));
}

export function buildDefaultModeItinerary(
  destinationName: string,
  durationDays: number,
  durationNights: number,
  mode: TravelMode,
  baseDescription?: string
): string {
  const prefixByMode: Record<TravelMode, string> = {
    bus: `Travel comfortably via Executive AC Sleeper / Highway Coach to ${destinationName} (${durationDays} Days / ${durationNights} Nights).\n\nBus Journey Highlights:\n• Departure: Evening/morning boarding from Dhaka AC Bus Terminal with highway refreshment stopovers and onboard tour escort.\n• Transfers: Seamless coach-to-resort shuttle upon arrival and dedicated local sightseeing vehicles throughout your stay.\n• Return: Relaxed overland return journey back to Dhaka drop-off point.`,
    train: `Enjoy a scenic and punctual rail journey via Express AC Train to ${destinationName} (${durationDays} Days / ${durationNights} Nights).\n\nTrain Journey Highlights:\n• Departure: Reserved Snigdha / AC Berth boarding from Kamalapur Railway Station with priority group seating.\n• Transfers: Station reception by our local ground coordinator and private AC transfer directly to your resort.\n• Return: Scenic afternoon or overnight rail departure back to Dhaka.`,
    air: `Maximize your vacation hours with a fast, hassle-free flight journey to ${destinationName} (${durationDays} Days / ${durationNights} Nights).\n\nAir Journey Highlights:\n• Departure: Round-trip airfare included with priority airport check-in assistance from Dhaka.\n• Transfers: VIP private chauffeur pickup right from the arrival terminal for early resort check-in and extra daytime leisure.\n• Return: Comfortable afternoon/evening return flight with luggage allowance included.`,
  };

  if (baseDescription && baseDescription.trim().length > 0) {
    return `${prefixByMode[mode]}\n\nDestination Program:\n${baseDescription.trim()}`;
  }
  return prefixByMode[mode];
}

export interface TourGuideInfo {
  name: string;
  role: string;
  phone: string;
  photo: string;
  bio: string;
}

export function getDefaultGuideForMode(
  mode: TravelMode,
  destinationName: string = 'Bangladesh'
): TourGuideInfo {
  const dest = destinationName || 'your destination';
  const guides: Record<TravelMode, TourGuideInfo> = {
    bus: {
      name: 'Rezaul Karim',
      role: 'Senior Highway & Overland Escort',
      phone: '+880 1711-240811',
      photo:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
      bio: `Boards with your group from the Dhaka AC Coach Terminal and oversees highway rest stops, resort check-in, and all local sightseeing across ${dest}.`,
    },
    train: {
      name: 'Tariqul Islam',
      role: 'Rail Transit & Station Coordinator',
      phone: '+880 1819-550312',
      photo:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      bio: `Coordinates Kamalapur Railway Station boarding, Snigdha/AC cabin seating, and seamless station-to-resort private transfers in ${dest}.`,
    },
    air: {
      name: 'Nuzhat Tabassum',
      role: 'VIP Flight & Concierge Tour Director',
      phone: '+880 1715-880924',
      photo:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      bio: `Handles priority Dhaka airport check-in assistance, VIP arrival lounge pickup, and curated express sightseeing in ${dest}.`,
    },
  };

  return guides[mode];
}

export interface HotelStayInfo {
  name: string;
  category: string;
  location: string;
  roomType: string;
  checkInOut: string;
  amenities: string[];
  amenitiesText: string;
  photo: string;
  description: string;
}

export function getDefaultHotelForMode(
  mode: TravelMode,
  destinationName: string = 'Bangladesh'
): HotelStayInfo {
  const dest = destinationName || 'Destination';
  const key = dest.toLowerCase();

  const photoByMode: Record<TravelMode, string> = {
    bus: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    train: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    air: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
  };

  type ModeHotelSeed = Record<
    TravelMode,
    { name: string; category: string; location: string; roomType: string; checkInOut: string; amenities: string; description: string }
  >;

  const catalog: Array<{ match: string[]; hotels: ModeHotelSeed }> = [
    {
      match: ["cox's bazar", 'coxs bazar', 'cox'],
      hotels: {
        bus: {
          name: 'Hotel Sea Crown & Coastal Wing',
          category: '3★ Executive Beach Hotel',
          location: 'Kolatoli Marine Drive, Cox\'s Bazar · 3 min walk to beach',
          roomType: 'AC Super Deluxe Twin / Couple Room',
          checkInOut: 'Check-in: 1:00 PM · Check-out: 11:00 AM',
          amenities: 'Daily Buffet Breakfast, AC Wi-Fi Rooms, Rooftop Sea Deck, 24/7 Reception',
          description: 'Clean beachfront wing located steps from Kolatoli sunset point, ideal for overland coach groups seeking direct coastal access.',
        },
        train: {
          name: 'Ocean Paradise Hotel & Resort',
          category: '4★ Premium Sea-View Resort',
          location: 'Kolatoli Road, Cox\'s Bazar · Direct Station Transfer',
          roomType: 'Premier Sea-Facing Balcony Room',
          checkInOut: 'Check-in: 12:30 PM · Check-out: 11:30 AM',
          amenities: 'Infinity Pool, Buffet Breakfast, Fitness Studio, Private AC Station Pickup',
          description: 'Refined four-star resort featuring panoramic Bay of Bengal balconies, infinity swimming pool, and quick access from Cox\'s Bazar Railway Station.',
        },
        air: {
          name: 'Royal Tulip Sea Pearl Beach Resort',
          category: '5★ Luxury Private-Beach Resort',
          location: 'Inani Beach, Marine Drive · 20 min VIP Airport Transfer',
          roomType: 'Luxury Ocean-View Suite with Private Balcony',
          checkInOut: 'Priority Early Check-in: 11:00 AM · Late Check-out: 1:00 PM',
          amenities: 'Private Beachfront, Water Park & Infinity Pool, Gourmet Breakfast, VIP Airport Chauffeur, Spa Access',
          description: 'Five-star coastal sanctuary along secluded Inani Beach reserved for By Air travelers with priority suite check-in and VIP chauffeur pickup.',
        },
      },
    },
    {
      match: ['sajek'],
      hotels: {
        bus: {
          name: 'Meghpunji Cliffside Eco Resort',
          category: '3★ Hilltop Wooden Cottage',
          location: 'Ruilui Para Ridge, Sajek Valley',
          roomType: 'Standard Bamboo & Timber View Cottage',
          checkInOut: 'Check-in: 12:30 PM · Check-out: 10:30 AM',
          amenities: 'Sunrise Balcony, Traditional Hill Breakfast, Campfire Terrace, Solar Backup',
          description: 'Authentic hillside wooden cottages perched along Ruilui Para overlooking morning cloud beds.',
        },
        train: {
          name: 'Runmoy Heritage Hill Retreat',
          category: '4★ Boutique Mountain Lodge',
          location: 'Konglak Trail Ridge, Sajek Valley',
          roomType: 'Deluxe Cloud-Panorama Valley Suite',
          checkInOut: 'Check-in: 12:00 PM · Check-out: 11:00 AM',
          amenities: 'Panoramic Cloud Deck, Hot Water, Complimentary Breakfast & BBQ Dinner, Chander Gari Transfer',
          description: 'Elevated boutique mountain lodge with uninterrupted Konglak valley views and curated evening hilltop BBQ.',
        },
        air: {
          name: 'Sajek Cloud Crown Luxury Villa',
          category: '5★ Premier Cliffside Villa',
          location: 'Helipad Crest, Sajek Valley · VIP Chattogram Airport Transfer',
          roomType: 'Glass-Front Luxury Sky Villa',
          checkInOut: 'Priority Check-in: 11:00 AM · Late Check-out: 12:30 PM',
          amenities: 'Floor-to-Ceiling Cloud Glass Terrace, Private Butler Host, Full-Board Dining, VIP SUV Mountain Ascent',
          description: 'Exclusive glass-front sky villas at Sajek\'s highest vantage point paired with private air-conditioned SUV transfer from Chattogram airport.',
        },
      },
    },
    {
      match: ['saint martin', "st. martin"],
      hotels: {
        bus: {
          name: 'Blue Marine Beach Resort',
          category: '3★ Island Beach Resort',
          location: 'West Beachfront, Saint Martin\'s Island',
          roomType: 'Island Garden Deluxe Room',
          checkInOut: 'Check-in: 1:00 PM · Check-out: 10:30 AM',
          amenities: 'Island Breakfast, Beach Hammocks, Generator Backup, Jetty Transfer',
          description: 'Cozy coral-island cottages near West Beach sunset shore with effortless ferry jetty transfers.',
        },
        train: {
          name: 'Coral View Island Resort',
          category: '4★ Oceanfront Eco-Resort',
          location: 'North Coral Shore, Saint Martin\'s Island',
          roomType: 'Ocean Breeze Terrace Villa',
          checkInOut: 'Check-in: 12:00 PM · Check-out: 11:00 AM',
          amenities: 'Seafront Dining Deck, Snorkeling Gear, Island Breakfast & Seafood BBQ, Express Ferry Lounge',
          description: 'Breezy oceanfront eco-villas featuring sunset dining decks and reserved premium ferry seating.',
        },
        air: {
          name: 'Dream Night Island Luxury Retreat',
          category: '5★ Exclusive Private Beach Villas',
          location: 'South Chera Dwip Coastline, Saint Martin\'s',
          roomType: 'Private Oceanfront Horizon Villa',
          checkInOut: 'Priority Check-in: 11:30 AM · Check-out: 12:00 PM',
          amenities: 'Private Beach Cabana, Chef-Curated Coral BBQ, High-Speed Transfer Boat, VIP Cox\'s Bazar Airport Pickup',
          description: 'Secluded oceanfront horizon villas reserved for flight guests with fast-track Cox\'s Bazar airport-to-teknaf transfer.',
        },
      },
    },
    {
      match: ['sundarban'],
      hotels: {
        bus: {
          name: 'MV Abashon Cruise Vessel (Standard)',
          category: '3★ River Expedition Vessel',
          location: 'Khulna – Kotka Mangrove Waterways',
          roomType: 'Twin-Bunk AC River Cabin',
          checkInOut: 'Embarkation: 7:30 AM · Disembarkation: 5:00 PM',
          amenities: 'All 3-Time Meals & Snacks, Observation Sun Deck, Forest Guard Escort, Canal Dinghy Boat',
          description: 'Dedicated mangrove expedition ship with AC cabins and open-air observation deck for spotting wildlife.',
        },
        train: {
          name: 'MV Sundori Explorer Cruiser',
          category: '4★ Boutique River Cruiser',
          location: 'Khulna Station Dock – Jamtola Beach Trail',
          roomType: 'Upper-Deck AC River-View Cabin',
          checkInOut: 'Embarkation: 7:00 AM · Disembarkation: 5:30 PM',
          amenities: 'En-Suite Hot Shower, Full-Board Live Kitchen, Binoculars & Naturalist Briefing, Khulna Rail Station Shuttle',
          description: 'Upgraded upper-deck en-suite cabins with direct private shuttle from Khulna Railway Station.',
        },
        air: {
          name: 'MV Bengal Boutique Luxury Yacht',
          category: '5★ Luxury River Expedition Yacht',
          location: 'Jessore Airport VIP Transfer – Deep Sundarbans Reserve',
          roomType: 'VIP Panoramic Master Stateroom',
          checkInOut: 'VIP Embarkation: 7:00 AM · Flexible Disembarkation',
          amenities: 'Private Balcony Stateroom, Gourmet Chef Dining, Private Dinghy Safari, VIP Jessore Airport SUV',
          description: 'Intimate luxury river yacht pairing Jessore flight convenience with private balcony staterooms and exclusive creek safaris.',
        },
      },
    },
    {
      match: ['sreemangal', 'sylhet'],
      hotels: {
        bus: {
          name: 'Tea Heaven Resort & Spa',
          category: '3★ Garden Tea Estate Resort',
          location: 'Sreemangal Tea Valley, Moulvibazar',
          roomType: 'AC Garden Wing Room',
          checkInOut: 'Check-in: 1:00 PM · Check-out: 11:00 AM',
          amenities: 'Tea Garden Trail Access, Breakfast, Cycling Track, Bonfire Lawn',
          description: 'Serene resort surrounded by lush tea slopes and quick overland access to Lawachara Rainforest.',
        },
        train: {
          name: 'Novem Eco Resort & Cottages',
          category: '4★ Hillock Eco-Luxury Resort',
          location: 'Bisharampur Tea Hill, Sreemangal',
          roomType: 'Wooden Hillside Mud-House / Villa',
          checkInOut: 'Check-in: 12:00 PM · Check-out: 11:30 AM',
          amenities: 'Hilltop Swimming Pool, Ethnic Dining, Seven-Layer Tea Tasting, Private Station Pickup',
          description: 'Eco-luxury wooden cottages nestled on private tea hillocks with seamless Sreemangal Rail Station transfers.',
        },
        air: {
          name: 'Grand Sultan Tea Resort & Golf',
          category: '5★ Luxury Tea Estate Palace',
          location: 'Sreemangal, Sylhet Division · VIP Sylhet Airport Car',
          roomType: 'King Hill-View Luxury Suite',
          checkInOut: 'Priority Check-in: 11:00 AM · Late Check-out: 1:00 PM',
          amenities: 'Championship Golf & Tennis, Temperature-Controlled Pool, 3D Theater, Fine Dining, VIP Airport Sedan',
          description: 'Bangladesh\'s premier five-star tea-estate sanctuary tailored for By Air travelers flying into Sylhet.',
        },
      },
    },
  ];

  const matched = catalog.find((entry) => entry.match.some((m) => key.includes(m)));
  const selected = matched
    ? matched.hotels[mode]
    : ({
        bus: {
          name: `${dest} Grand Comfort Inn`,
          category: '3★ Executive Tourist Hotel',
          location: `Central Sightseeing District, ${dest}`,
          roomType: 'AC Executive Double / Twin Room',
          checkInOut: 'Check-in: 1:00 PM · Check-out: 11:00 AM',
          amenities: 'Complimentary Breakfast, AC Rooms, Free Wi-Fi, Coach Terminal Drop-off',
          description: `Centrally situated executive hotel curated for By Bus travelers with smooth coach arrival and sightseeing pickup in ${dest}.`,
        },
        train: {
          name: `${dest} Heritage Courtyard Resort`,
          category: '4★ Boutique Comfort Resort',
          location: `Scenic Station Boulevard, ${dest}`,
          roomType: 'Premier Courtyard Balcony Room',
          checkInOut: 'Check-in: 12:30 PM · Check-out: 11:30 AM',
          amenities: 'Buffet Breakfast, Swimming Pool, Lounge Wi-Fi, Private Rail Station Shuttle',
          description: `Upscale four-star courtyard property offering relaxed scenic balconies and direct rail station transfers in ${dest}.`,
        },
        air: {
          name: `${dest} Horizon Signature Resort & Spa`,
          category: '5★ Luxury Flagship Resort',
          location: `Premier Viewpoint Zone, ${dest} · VIP Airport Chauffeur`,
          roomType: 'Signature Panoramic Luxury Suite',
          checkInOut: 'Priority Early Check-in: 11:00 AM · Late Check-out: 1:00 PM',
          amenities: 'VIP Airport Chauffeur, Gourmet Breakfast & Dinner, Infinity Pool, Wellness Spa',
          description: `Flagship five-star resort reserved exclusively for By Air guests with priority suite access and private airport transfers in ${dest}.`,
        },
      } as ModeHotelSeed)[mode];

  return {
    name: selected.name,
    category: selected.category,
    location: selected.location,
    roomType: selected.roomType,
    checkInOut: selected.checkInOut,
    amenitiesText: selected.amenities,
    amenities: selected.amenities
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean),
    photo: photoByMode[mode],
    description: selected.description,
  };
}

export function getDefaultBenefitsForMode(
  mode: TravelMode,
  destinationName: string = 'Destination',
  durationDays: number = 3,
  durationNights: number = 2
): string[] {
  const dest = destinationName || 'your destination';
  if (mode === 'bus') {
    return [
      'Round-trip Executive AC Sleeper / Highway Coach seats with reclining comfort',
      `Onboard Highway Tour Escort accompanying you throughout the ${durationDays}D/${durationNights}N trip`,
      `Direct coach-to-hotel transfer & full local sightseeing vehicles in ${dest}`,
      'Flexible highway refreshment breaks & zero luggage-weight surcharges',
      'Curated 3★ Executive hotel stay included with daily complimentary breakfast',
    ];
  }
  if (mode === 'train') {
    return [
      'Reserved Snigdha / AC Berth Intercity Train tickets with zero highway traffic delays',
      `Kamalapur Station priority boarding & dedicated rail coordinator for ${dest}`,
      'Private station-to-resort AC shuttle ready upon train arrival',
      'Upgraded 4★ Premium / Boutique resort room with scenic balcony & breakfast',
      'Relaxed onboard dining freedom & panoramic countryside route',
    ];
  }
  return [
    `Round-trip domestic/international airfare to ${dest} maximizing your vacation hours`,
    'Priority airport check-in assistance & dedicated VIP Concierge Tour Director',
    'Private chauffeur pickup from arrival terminal + early 11:00 AM hotel check-in',
    'Upgraded 5★ Luxury Resort Suite accommodation with complimentary spa/pool perks',
    'Checked + cabin baggage allowance & express sightseeing schedule included',
  ];
}

export function buildDefaultTransportOptions(
  basePrice: number,
  originalPrice?: number,
  baseSeats: number = 12,
  destinationName: string = 'Destination',
  durationDays: number = 3,
  durationNights: number = 2,
  baseDescription?: string
): TransportOption[] {
  const safeBase = Math.max(1000, Number(basePrice) || 10000);
  const ratio = originalPrice && originalPrice > safeBase ? originalPrice / safeBase : 1.15;

  const busPrice = safeBase;
  const trainPrice = roundToHundred(safeBase * 1.12);
  const airPrice = roundToHundred(safeBase * 1.55);

  const busGuide = getDefaultGuideForMode('bus', destinationName);
  const trainGuide = getDefaultGuideForMode('train', destinationName);
  const airGuide = getDefaultGuideForMode('air', destinationName);

  const busHotel = getDefaultHotelForMode('bus', destinationName);
  const trainHotel = getDefaultHotelForMode('train', destinationName);
  const airHotel = getDefaultHotelForMode('air', destinationName);

  return [
    {
      mode: 'bus',
      label: 'By Bus',
      price: busPrice,
      originalPrice: roundToHundred(busPrice * ratio),
      availableSeats: getDefaultSeatsForMode(baseSeats, 'bus'),
      itineraryOverview: buildDefaultModeItinerary(destinationName, durationDays, durationNights, 'bus', baseDescription),
      note: 'AC Executive Coach / Overland Transfer',
      tourGuideName: busGuide.name,
      tourGuideRole: busGuide.role,
      tourGuidePhone: busGuide.phone,
      tourGuidePhoto: busGuide.photo,
      tourGuideBio: busGuide.bio,
      hotelName: busHotel.name,
      hotelCategory: busHotel.category,
      hotelLocation: busHotel.location,
      hotelRoomType: busHotel.roomType,
      hotelCheckInOut: busHotel.checkInOut,
      hotelAmenities: busHotel.amenitiesText,
      hotelPhoto: busHotel.photo,
      hotelDescription: busHotel.description,
      modeBenefits: getDefaultBenefitsForMode('bus', destinationName, durationDays, durationNights),
    },
    {
      mode: 'train',
      label: 'By Train',
      price: trainPrice,
      originalPrice: roundToHundred(trainPrice * ratio),
      availableSeats: getDefaultSeatsForMode(baseSeats, 'train'),
      itineraryOverview: buildDefaultModeItinerary(destinationName, durationDays, durationNights, 'train', baseDescription),
      note: 'AC Intercity / Scenic Express Rail',
      tourGuideName: trainGuide.name,
      tourGuideRole: trainGuide.role,
      tourGuidePhone: trainGuide.phone,
      tourGuidePhoto: trainGuide.photo,
      tourGuideBio: trainGuide.bio,
      hotelName: trainHotel.name,
      hotelCategory: trainHotel.category,
      hotelLocation: trainHotel.location,
      hotelRoomType: trainHotel.roomType,
      hotelCheckInOut: trainHotel.checkInOut,
      hotelAmenities: trainHotel.amenitiesText,
      hotelPhoto: trainHotel.photo,
      hotelDescription: trainHotel.description,
      modeBenefits: getDefaultBenefitsForMode('train', destinationName, durationDays, durationNights),
    },
    {
      mode: 'air',
      label: 'By Air',
      price: airPrice,
      originalPrice: roundToHundred(airPrice * ratio),
      availableSeats: getDefaultSeatsForMode(baseSeats, 'air'),
      itineraryOverview: buildDefaultModeItinerary(destinationName, durationDays, durationNights, 'air', baseDescription),
      note: 'Round-Trip Flight & Airport Transfers',
      tourGuideName: airGuide.name,
      tourGuideRole: airGuide.role,
      tourGuidePhone: airGuide.phone,
      tourGuidePhoto: airGuide.photo,
      tourGuideBio: airGuide.bio,
      hotelName: airHotel.name,
      hotelCategory: airHotel.category,
      hotelLocation: airHotel.location,
      hotelRoomType: airHotel.roomType,
      hotelCheckInOut: airHotel.checkInOut,
      hotelAmenities: airHotel.amenitiesText,
      hotelPhoto: airHotel.photo,
      hotelDescription: airHotel.description,
      modeBenefits: getDefaultBenefitsForMode('air', destinationName, durationDays, durationNights),
    },
  ];
}

export function getPackageTransportOptions(pkg: TourPackage): TransportOption[] {
  const defaults = buildDefaultTransportOptions(
    pkg.currentPrice,
    pkg.originalPrice,
    pkg.availableSeats,
    pkg.destinationName,
    pkg.durationDays,
    pkg.durationNights,
    pkg.description
  );

  if (pkg.transportOptions && pkg.transportOptions.length > 0) {
    const order: TravelMode[] = ['bus', 'train', 'air'];
    return order.map((mode) => {
      const existing = pkg.transportOptions!.find((o) => o.mode === mode);
      const fallback = defaults.find((d) => d.mode === mode)!;
      if (existing) {
        return {
          ...fallback,
          ...existing,
          availableSeats:
            typeof existing.availableSeats === 'number'
              ? existing.availableSeats
              : fallback.availableSeats,
          itineraryOverview:
            existing.itineraryOverview && existing.itineraryOverview.trim().length > 0
              ? existing.itineraryOverview
              : fallback.itineraryOverview,
          tourGuideName:
            existing.tourGuideName && existing.tourGuideName.trim().length > 0
              ? existing.tourGuideName
              : fallback.tourGuideName,
          tourGuideRole:
            existing.tourGuideRole && existing.tourGuideRole.trim().length > 0
              ? existing.tourGuideRole
              : fallback.tourGuideRole,
          tourGuidePhone:
            existing.tourGuidePhone && existing.tourGuidePhone.trim().length > 0
              ? existing.tourGuidePhone
              : fallback.tourGuidePhone,
          tourGuidePhoto:
            existing.tourGuidePhoto && existing.tourGuidePhoto.trim().length > 0
              ? existing.tourGuidePhoto
              : fallback.tourGuidePhoto,
          tourGuideBio:
            existing.tourGuideBio && existing.tourGuideBio.trim().length > 0
              ? existing.tourGuideBio
              : fallback.tourGuideBio,
          hotelName:
            existing.hotelName && existing.hotelName.trim().length > 0
              ? existing.hotelName
              : fallback.hotelName,
          hotelCategory:
            existing.hotelCategory && existing.hotelCategory.trim().length > 0
              ? existing.hotelCategory
              : fallback.hotelCategory,
          hotelLocation:
            existing.hotelLocation && existing.hotelLocation.trim().length > 0
              ? existing.hotelLocation
              : fallback.hotelLocation,
          hotelRoomType:
            existing.hotelRoomType && existing.hotelRoomType.trim().length > 0
              ? existing.hotelRoomType
              : fallback.hotelRoomType,
          hotelCheckInOut:
            existing.hotelCheckInOut && existing.hotelCheckInOut.trim().length > 0
              ? existing.hotelCheckInOut
              : fallback.hotelCheckInOut,
          hotelAmenities:
            existing.hotelAmenities && existing.hotelAmenities.trim().length > 0
              ? existing.hotelAmenities
              : fallback.hotelAmenities,
          hotelPhoto:
            existing.hotelPhoto && existing.hotelPhoto.trim().length > 0
              ? existing.hotelPhoto
              : fallback.hotelPhoto,
          hotelDescription:
            existing.hotelDescription && existing.hotelDescription.trim().length > 0
              ? existing.hotelDescription
              : fallback.hotelDescription,
          modeBenefits:
            Array.isArray(existing.modeBenefits) && existing.modeBenefits.length > 0
              ? existing.modeBenefits
              : fallback.modeBenefits,
        };
      }
      return fallback;
    });
  }
  return defaults;
}

export function getTransportOption(pkg: TourPackage, mode: TravelMode = 'bus'): TransportOption {
  const options = getPackageTransportOptions(pkg);
  return options.find((o) => o.mode === mode) || options[0];
}

export function getPackagePriceForMode(pkg: TourPackage, mode: TravelMode = 'bus'): number {
  return getTransportOption(pkg, mode).price;
}

export function getPackageAvailableSeats(pkg: TourPackage, mode: TravelMode = 'bus'): number {
  const opt = getTransportOption(pkg, mode);
  return typeof opt.availableSeats === 'number' ? opt.availableSeats : pkg.availableSeats;
}

export function getPackageItinerary(pkg: TourPackage, mode: TravelMode = 'bus'): string {
  const opt = getTransportOption(pkg, mode);
  return opt.itineraryOverview || pkg.description;
}

export function getPackageTourGuide(pkg: TourPackage, mode: TravelMode = 'bus'): TourGuideInfo {
  const opt = getTransportOption(pkg, mode);
  const fallback = getDefaultGuideForMode(mode, pkg.destinationName);
  return {
    name: opt.tourGuideName || fallback.name,
    role: opt.tourGuideRole || fallback.role,
    phone: opt.tourGuidePhone || fallback.phone,
    photo: opt.tourGuidePhoto || fallback.photo,
    bio: opt.tourGuideBio || fallback.bio,
  };
}

export function getPackageHotel(pkg: TourPackage, mode: TravelMode = 'bus'): HotelStayInfo {
  const opt = getTransportOption(pkg, mode);
  const fallback = getDefaultHotelForMode(mode, pkg.destinationName);
  const amenitiesText = opt.hotelAmenities || fallback.amenitiesText;
  return {
    name: opt.hotelName || fallback.name,
    category: opt.hotelCategory || fallback.category,
    location: opt.hotelLocation || fallback.location,
    roomType: opt.hotelRoomType || fallback.roomType,
    checkInOut: opt.hotelCheckInOut || fallback.checkInOut,
    amenitiesText,
    amenities: amenitiesText
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean),
    photo: opt.hotelPhoto || fallback.photo,
    description: opt.hotelDescription || fallback.description,
  };
}

export function getPackageModeBenefits(pkg: TourPackage, mode: TravelMode = 'bus'): string[] {
  const opt = getTransportOption(pkg, mode);
  if (Array.isArray(opt.modeBenefits) && opt.modeBenefits.length > 0) {
    return opt.modeBenefits;
  }
  return getDefaultBenefitsForMode(mode, pkg.destinationName, pkg.durationDays, pkg.durationNights);
}

export function getDiscountPercentage(current: number, original?: number): number {
  if (!original || original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}
