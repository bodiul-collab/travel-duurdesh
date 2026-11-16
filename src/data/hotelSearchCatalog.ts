export type HotelCategory = 'luxury' | 'midrange' | 'budget' | 'family';

export interface HotelSearchListing {
  id: string;
  name: string;
  category: HotelCategory;
  categoryLabel: string;
  stars: number;
  guestScore: number;
  district: string;
  distanceLabel: string;
  nightlyUsd: number;
  amenities: string[];
  summary: string;
  badge: string;
}

interface CityHotelCatalogEntry {
  cityNames: string[];
  country: string;
  overviewTip: string;
  listings: HotelSearchListing[];
}

const CURATED_CITY_CATALOG: CityHotelCatalogEntry[] = [
  {
    cityNames: ['makkah', 'mecca'],
    country: 'Saudi Arabia',
    overviewTip: 'For step-free access to Masjid al-Haram, compare Abraj Al Bait, Jabal Omar, and Ajyad hotels; Kudai and Aziziyah offer dedicated 24/7 Haram shuttles at budget rates.',
    listings: [
      {
        id: 'mak-1',
        name: 'Abraj Al Bait Clock Tower 5-Star Sanctuary',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.8,
        district: 'Abraj Al Bait Complex',
        distanceLabel: '50m from King Abdulaziz Gate',
        nightlyUsd: 295,
        amenities: ['Haram Audio Feed', 'Private Prayer Hall', 'Halal Breakfast', 'Direct Piazza Access'],
        summary: 'Steps directly onto the Haram courtyard with optional Kaaba-view suites and full wheelchair access.',
        badge: 'Haram Front'
      },
      {
        id: 'mak-2',
        name: 'Jabal Omar Conrad / Hyatt Category Suite',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 5,
        guestScore: 4.7,
        district: 'Jabal Omar District',
        distanceLabel: '250m to Masjid al-Haram Escalators',
        nightlyUsd: 265,
        amenities: ['Connecting Family Rooms', 'Multilingual Concierge', 'Halal Dining', 'Elevator Access'],
        summary: 'Spacious multi-bed layouts tailored for families and elderly pilgrims visiting with children.',
        badge: 'Family Pick'
      },
      {
        id: 'mak-3',
        name: 'Ajyad Street Courtyard 4-Star Hotel',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Ajyad Street',
        distanceLabel: '450m level walk to Ajyad Gate',
        nightlyUsd: 135,
        amenities: ['24-Hr Zamzam Lounge', 'Free Wi-Fi', 'Halal Buffet', 'Luggage Concierge'],
        summary: 'Balanced walking proximity and mid-range nightly value along the lively Ajyad corridor.',
        badge: 'Top Value'
      },
      {
        id: 'mak-4',
        name: 'Ibrahim Al Khalil Pilgrim Residence',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.4,
        district: 'Ibrahim Al Khalil Road',
        distanceLabel: '650m walk to King Fahd Gate',
        nightlyUsd: 112,
        amenities: ['Quad & Triple Rooms', 'Prayer Mats Included', '24-Hr Reception', 'Halal Restaurants Nearby'],
        summary: 'Surrounded by 24/7 South Asian, Turkish, and Arabic eateries on a direct pedestrian route to the Haram.',
        badge: 'Popular Stay'
      },
      {
        id: 'mak-5',
        name: 'Kudai Express Shuttle Pilgrim Hotel',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.3,
        district: 'Kudai / Ring Road',
        distanceLabel: '8 min via 24/7 Direct Haram Shuttle',
        nightlyUsd: 54,
        amenities: ['Free 24/7 Haram Shuttle', 'Clean AC Rooms', 'Free Wi-Fi', 'Laundry Service'],
        summary: 'Exceptional pilgrim value with uninterrupted coach transfers straight to the Haram bus terminal.',
        badge: 'Best Budget'
      },
      {
        id: 'mak-6',
        name: 'Al Aziziyah Value Group & Family Hotel',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Al Aziziyah',
        distanceLabel: '12 min via Dedicated Haram Bus',
        nightlyUsd: 46,
        amenities: ['Large Group Suites', 'Shuttle Included', 'Halal Kitchen', 'Supermarket Nearby'],
        summary: 'Quiet residential district ideal for longer Umrah stays, solo travelers, and group families.',
        badge: 'Long-Stay Save'
      }
    ]
  },
  {
    cityNames: ['madinah', 'medina'],
    country: 'Saudi Arabia',
    overviewTip: 'Northern Central Area (Markaziyah Shamaliyah) sits steps from the Ladies’ Prayer Gates (16–25) and Rawdah access, while Southern Markaziyah offers quieter boutique stays.',
    listings: [
      {
        id: 'med-1',
        name: 'Northern Markaziyah Mosque-Front 5-Star',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.8,
        district: 'Northern Central Area',
        distanceLabel: '80m to Ladies Gates 16–25',
        nightlyUsd: 245,
        amenities: ['Direct Courtyard View', 'Halal Gourmet Breakfast', 'Step-Free Access', 'Free Wi-Fi'],
        summary: 'Immediate pedestrian plaza access to Al-Masjid an-Nabawi with refined suites and courtyard views.',
        badge: 'Courtyard Front'
      },
      {
        id: 'med-2',
        name: 'Markaziyah Family Quad & Executive Suite',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 5,
        guestScore: 4.7,
        district: 'Central Markaziyah',
        distanceLabel: '180m walk to Bab al-Salam / Rawdah',
        nightlyUsd: 198,
        amenities: ['Quad Beds & Living Area', 'Kids Meal Options', 'Medical Desk', '24-Hr Room Service'],
        summary: 'Spacious family floorplans positioned on flat marble paths within a 3-minute stroll of the mosque.',
        badge: 'Family Favorite'
      },
      {
        id: 'med-3',
        name: 'Western Piazza 4-Star Heritage Hotel',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Western Markaziyah',
        distanceLabel: '300m to Al-Masjid an-Nabawi',
        nightlyUsd: 118,
        amenities: ['Halal Breakfast', 'Prayer Mat & Qibla', 'Quiet Courtyard', '24-Hr Front Desk'],
        summary: 'Comfortable 4-star rooms inside the pedestrian ring road with easy access to Taiba Shopping Center.',
        badge: 'Great Location'
      },
      {
        id: 'med-4',
        name: 'Southern Central Gateway 4-Star Stay',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.4,
        district: 'Southern Markaziyah',
        distanceLabel: '420m walk to Mosque Courtyard',
        nightlyUsd: 96,
        amenities: ['Modern Elevators', 'Free Wi-Fi', 'Halal Dining', 'Luggage Storage'],
        summary: 'Peaceful southern plaza entry with straightforward taxi pickup for Quba Mosque Ziyarat.',
        badge: 'Top Value'
      },
      {
        id: 'med-5',
        name: 'King Faisal Ring Clean 3-Star Inn',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'King Faisal Road Corridor',
        distanceLabel: '650m walk to Outer Courtyard',
        nightlyUsd: 52,
        amenities: ['Clean AC Rooms', '24-Hr Reception', 'Free Wi-Fi', 'Halal Cafes Adjacent'],
        summary: 'Reliable budget rooms inside walking distance without needing daily shuttles.',
        badge: 'Best Budget'
      },
      {
        id: 'med-6',
        name: 'Quba Boulevard Value Pilgrim Lodge',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.1,
        district: 'Quba Avenue',
        distanceLabel: '5 min drive / Quba Walkway nearby',
        nightlyUsd: 42,
        amenities: ['Triple & Quad Rooms', 'Free Parking', 'Free Wi-Fi', 'Local Markets'],
        summary: 'Affordable lodging along the scenic Quba Boulevard connecting Masjid Quba and the Prophet’s Mosque.',
        badge: 'Budget Save'
      }
    ]
  },
  {
    cityNames: ['dubai'],
    country: 'United Arab Emirates',
    overviewTip: 'Downtown & Business Bay offer Burj Khalifa views on the Red Metro Line; Deira and Bur Dubai provide authentic heritage markets and halal eateries at lower nightly rates.',
    listings: [
      {
        id: 'dxb-1',
        name: 'Downtown Burj Khalifa View 5-Star Hotel',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.9,
        district: 'Downtown Dubai',
        distanceLabel: '300m to Dubai Mall & Fountain',
        nightlyUsd: 335,
        amenities: ['Infinity Pool', '100% Halal Dining', 'Metro Access', 'Concierge'],
        summary: 'Flagship luxury tower overlooking the Dubai Fountain promenade with direct air-conditioned Metro links.',
        badge: 'Luxury Icon'
      },
      {
        id: 'dxb-2',
        name: 'JBR & Dubai Marina Waterfront Family Resort',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 5,
        guestScore: 4.7,
        district: 'Dubai Marina / JBR',
        distanceLabel: 'Beachfront Walk & Tram Access',
        nightlyUsd: 260,
        amenities: ['2-Bed Apartments', 'Kids Club', 'Private Beach', 'Halal Room Service'],
        summary: 'Resort-style family suites steps from The Walk at JBR and family beach attractions.',
        badge: 'Family Beach'
      },
      {
        id: 'dxb-3',
        name: 'Business Bay Canal 4-Star Executive',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.6,
        district: 'Business Bay',
        distanceLabel: '6 min to Downtown via Metro',
        nightlyUsd: 138,
        amenities: ['Rooftop Pool', 'Halal Breakfast', 'Free Wi-Fi', 'Gym Access'],
        summary: 'Modern high-rise rooms along Dubai Water Canal offering Downtown convenience at mid-tier rates.',
        badge: 'Smart Choice'
      },
      {
        id: 'dxb-4',
        name: 'Al Barsha / Mall of the Emirates 4-Star Stay',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Al Barsha',
        distanceLabel: '250m to Red Line Metro',
        nightlyUsd: 115,
        amenities: ['Family Suites', 'Alcohol-Free Options', 'Halal Dining', 'Free Parking'],
        summary: 'Central Al Barsha location surrounded by affordable halal restaurants and rapid Metro connections.',
        badge: 'Family Value'
      },
      {
        id: 'dxb-5',
        name: 'Deira Creek Heritage 3-Star Boutique',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.3,
        district: 'Deira / Dubai Creek',
        distanceLabel: '200m to Union Metro Interchange',
        nightlyUsd: 62,
        amenities: ['2-Line Metro Access', 'Free Wi-Fi', '24-Hr Desk', 'Gold Souk Walk'],
        summary: 'Clean, modern rooms near both Red and Green Metro lines plus traditional spice and textile souks.',
        badge: 'Best Budget'
      },
      {
        id: 'dxb-6',
        name: 'Al Fahidi Bur Dubai Value Hotel',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Bur Dubai',
        distanceLabel: '15 min from DXB Airport',
        nightlyUsd: 54,
        amenities: ['Airport Transit Close', 'Halal Breakfast', 'Free Wi-Fi', 'Clean Modern Rooms'],
        summary: 'Accessible rates in historic Bur Dubai with effortless airport arrivals and creek abra crossings.',
        badge: 'Stopover Pick'
      }
    ]
  },
  {
    cityNames: ['istanbul'],
    country: 'Turkey',
    overviewTip: 'Stay in Sultanahmet for 5-minute walks to the Blue Mosque and Hagia Sophia, or choose Karaköy / Galata for waterfront cafes and T1 tram access.',
    listings: [
      {
        id: 'ist-1',
        name: 'Bosphorus Waterfront Palace 5-Star Stay',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.9,
        district: 'Beşiktaş / Bosphorus Strait',
        distanceLabel: 'Direct Strait Waterfront',
        nightlyUsd: 310,
        amenities: ['Turkish Hammam', 'Halal Fine Dining', 'Waterfront Terrace', 'Spa'],
        summary: 'Historic Ottoman elegance right on the Bosphorus shoreline with panoramic terrace dining.',
        badge: 'Waterfront Luxury'
      },
      {
        id: 'ist-2',
        name: 'Sultanahmet Mosque-View Boutique Mansion',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.7,
        district: 'Sultanahmet (Old City)',
        distanceLabel: '250m to Blue Mosque & Hagia Sophia',
        nightlyUsd: 128,
        amenities: ['Rooftop Kahvaltı', 'Restored Mansion', 'T1 Tram 3 Min', 'Halal Breakfast'],
        summary: 'Charming Ottoman-style hotel with rooftop views overlooking the Marmara Sea and domes.',
        badge: 'Historic Heart'
      },
      {
        id: 'ist-3',
        name: 'Galata & Karaköy Harbor Family Suites',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 4,
        guestScore: 4.6,
        district: 'Karaköy / Galata',
        distanceLabel: '350m to Galata Tower & Ferry Pier',
        nightlyUsd: 145,
        amenities: ['Spacious Apartments', 'Kitchenette', 'Ferry Access', 'Free Wi-Fi'],
        summary: 'Generous family apartments steps from T1 tram stations and Kadıköy ferry crossings.',
        badge: 'Family Choice'
      },
      {
        id: 'ist-4',
        name: 'Taksim Square Boulevard 4-Star Hotel',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.4,
        district: 'Taksim / Beyoğlu',
        distanceLabel: '200m to M2 Metro & İstiklal Ave',
        nightlyUsd: 98,
        amenities: ['Havaist Airport Bus Close', 'Halal Breakfast', '24-Hr Reception', 'Elevator'],
        summary: 'Direct airport shuttle proximity and M2 metro access for smooth cross-city sightseeing.',
        badge: 'Transit Hub'
      },
      {
        id: 'ist-5',
        name: 'Sirkeci Spice Bazaar Value Boutique',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.4,
        district: 'Sirkeci / Eminönü',
        distanceLabel: '150m to Marmaray & Spice Bazaar',
        nightlyUsd: 64,
        amenities: ['Marmaray Tunnel Link', 'Turkish Breakfast', 'Free Wi-Fi', 'Walkable Landmarks'],
        summary: 'Compact, spotless rooms right between the Golden Horn ferries and Topkapi Palace.',
        badge: 'Best Budget'
      },
      {
        id: 'ist-6',
        name: 'Fatih Mosque Quarter Clean Guesthouse',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Fatih District',
        distanceLabel: '400m to Fatih Mosque & Aksaray Tram',
        nightlyUsd: 44,
        amenities: ['Family Run', 'Halal Dining Around', 'Free Wi-Fi', 'Budget Rates'],
        summary: 'Traditional neighborhood hospitality with authentic halal street bakeries outside the lobby.',
        badge: 'Local Value'
      }
    ]
  },
  {
    cityNames: ['kuala lumpur', 'kl'],
    country: 'Malaysia',
    overviewTip: 'Kuala Lumpur offers extraordinary 5-star value around KLCC and Bukit Bintang; KL Sentral provides the 28-minute direct KLIA Ekspres link.',
    listings: [
      {
        id: 'kul-1',
        name: 'KLCC Twin Towers Skyline 5-Star Hotel',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.8,
        district: 'KLCC City Centre',
        distanceLabel: '200m to Petronas Towers & Suria KLCC',
        nightlyUsd: 162,
        amenities: ['Infinity Skyline Pool', 'JAKIM Halal Dining', 'Covered Walkway', 'Spa'],
        summary: 'Iconic 5-star hospitality with unobstructed Petronas Towers views at remarkable value.',
        badge: '5-Star Value'
      },
      {
        id: 'kul-2',
        name: 'KLCC Two-Bedroom Family Residence',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 4,
        guestScore: 4.7,
        district: 'KLCC / Jalan Ampang',
        distanceLabel: '5 min walk to KLCC Park',
        nightlyUsd: 118,
        amenities: ['Full Kitchen', 'Washer/Dryer', 'Rooftop Pool', 'Family Living Area'],
        summary: 'Spacious family apartment suites near halal food courts, Aquaria KLCC, and shaded parks.',
        badge: 'Family Pick'
      },
      {
        id: 'kul-3',
        name: 'Bukit Bintang Halal Pavilion 4-Star',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Bukit Bintang',
        distanceLabel: '200m to Pavilion Mall & MRT',
        nightlyUsd: 78,
        amenities: ['Surau Prayer Room', 'Halal Breakfast', 'MRT Access', 'Free Wi-Fi'],
        summary: 'Steps from Kuala Lumpur’s premier shopping promenade and late-night halal cafes.',
        badge: 'Shopping Hub'
      },
      {
        id: 'kul-4',
        name: 'KL Sentral Transit 4-Star Hotel',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'KL Sentral',
        distanceLabel: 'Connected to KLIA Ekspres Terminal',
        nightlyUsd: 69,
        amenities: ['Direct Airport Rail', 'Halal Restaurants', 'Gym', 'Early Check-In Options'],
        summary: 'Effortless airport rail connectivity and NU Sentral mall access under one roof.',
        badge: 'Best Transit'
      },
      {
        id: 'kul-5',
        name: 'Chow Kit / Kampung Baru Clean Boutique',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.3,
        district: 'Chow Kit / Kampung Baru',
        distanceLabel: '300m to Monorail Station',
        nightlyUsd: 34,
        amenities: ['Free Wi-Fi', 'Nearby Malay Halal Food', 'AC Rooms', '24-Hr Reception'],
        summary: 'Vibrant neighborhood known for authentic Malaysian cuisine and affordable boutique comfort.',
        badge: 'Best Budget'
      },
      {
        id: 'kul-6',
        name: 'Chinatown Pasar Seni Value Lodge',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Pasar Seni / Central Market',
        distanceLabel: '180m to Pasar Seni LRT & MRT',
        nightlyUsd: 29,
        amenities: ['LRT/MRT Interchange', '24-Hr Security', 'Free Wi-Fi', 'Central Walkability'],
        summary: 'Ultra-convenient transit base near Central Market, Merdeka Square, and river walks.',
        badge: 'Budget Save'
      }
    ]
  },
  {
    cityNames: ['singapore'],
    country: 'Singapore',
    overviewTip: 'Kampong Glam & Bugis put you beside Sultan Mosque and verified halal restaurants; Marina Bay and Chinatown maximize walkability via MRT.',
    listings: [
      {
        id: 'sin-1',
        name: 'Marina Bay Waterfront 5-Star Sanctuary',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.9,
        district: 'Marina Bay',
        distanceLabel: 'Steps to Gardens by the Bay & Promenade MRT',
        nightlyUsd: 345,
        amenities: ['Skyline Views', 'Halal-Certified Dining Options', 'Pool', 'Concierge'],
        summary: 'Prime waterfront luxury within walking distance of the Supertrees, Merlion Park, and Esplanade.',
        badge: 'Marina Front'
      },
      {
        id: 'sin-2',
        name: 'Kampong Glam / Arab Street 4-Star Heritage',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.6,
        district: 'Bugis & Kampong Glam',
        distanceLabel: '250m to Sultan Mosque & Bugis MRT',
        nightlyUsd: 165,
        amenities: ['Surrounded by Halal Dining', 'Downtown MRT', 'Free Wi-Fi', 'Rooftop Pool'],
        summary: 'Unbeatable Muslim-friendly hub next to Masjid Sultan, Haji Lane, and Bugis Junction.',
        badge: 'Muslim Friendly'
      },
      {
        id: 'sin-3',
        name: 'Orchard Boulevard Family Suite Hotel',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 4,
        guestScore: 4.6,
        district: 'Orchard Road',
        distanceLabel: '300m to Orchard MRT',
        nightlyUsd: 225,
        amenities: ['Connecting Family Suites', 'Pool', 'Mall Access', 'Cribs Available'],
        summary: 'Spacious rooms on Singapore’s leafy shopping avenue with smooth stroller access and transit.',
        badge: 'Family Comfort'
      },
      {
        id: 'sin-4',
        name: 'Chinatown / Clarke Quay 4-Star Boutique',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Chinatown / River',
        distanceLabel: '180m to Chinatown MRT Interchange',
        nightlyUsd: 148,
        amenities: ['Dual MRT Lines', 'Free Wi-Fi', '24-Hr Front Desk', 'Heritage Streets'],
        summary: 'Heritage shophouse charm with fast MRT rides to Sentosa HarbourFront and Marina Bay.',
        badge: 'Central Base'
      },
      {
        id: 'sin-5',
        name: 'Bugis / Lavender Modern 3-Star Stay',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.3,
        district: 'Lavender / Jalan Besar',
        distanceLabel: '250m to Green Line MRT (Direct to Changi)',
        nightlyUsd: 96,
        amenities: ['Green Line MRT', 'Halal Cafes Nearby', 'Free Wi-Fi', 'Clean Compact Rooms'],
        summary: 'Smart value on the East-West Green Line with a single-train journey to Changi Airport.',
        badge: 'Best Value'
      },
      {
        id: 'sin-6',
        name: 'Changi Expo & Transit Value Hotel',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Changi / East Coast',
        distanceLabel: '10 min to Jewel Changi Airport',
        nightlyUsd: 88,
        amenities: ['Early Flights Ready', 'Free Wi-Fi', 'Halal Hawker Options Nearby', '24-Hr Desk'],
        summary: 'Practical stay for late-night arrivals, short layovers, and East Coast Park visits.',
        badge: 'Airport Easy'
      }
    ]
  },
  {
    cityNames: ['dhaka'],
    country: 'Bangladesh',
    overviewTip: 'Gulshan 1 & 2 and Banani offer Dhaka’s safest diplomatic zones with 100% halal dining and backup power; Uttara minimizes transfers to Hazrat Shahjalal Airport.',
    listings: [
      {
        id: 'dac-1',
        name: 'Gulshan Avenue 5-Star Diplomatic Hotel',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.8,
        district: 'Gulshan 2 Diplomatic Zone',
        distanceLabel: 'Central Gulshan 2 Circle',
        nightlyUsd: 185,
        amenities: ['100% Halal Buffet', 'Backup Generator', '24/7 Security', 'Airport Transfer'],
        summary: 'Premier international standard with full backup power, executive lounges, and lakeside dining.',
        badge: 'Diplomatic Luxury'
      },
      {
        id: 'dac-2',
        name: 'Banani Boulevard Family Apart-Hotel',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 4,
        guestScore: 4.6,
        district: 'Banani Road 11',
        distanceLabel: 'Heart of Banani Dining District',
        nightlyUsd: 120,
        amenities: ['2-Bed Serviced Suites', 'Kitchenette', 'High-Speed Wi-Fi', 'Free Breakfast'],
        summary: 'Generous residential apartments ideal for diaspora families visiting relatives in Dhaka.',
        badge: 'Diaspora Favorite'
      },
      {
        id: 'dac-3',
        name: 'Gulshan 1 Lakeside 4-Star Executive',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Gulshan 1',
        distanceLabel: 'Steps to Police Plaza & Lake Walk',
        nightlyUsd: 85,
        amenities: ['Complimentary Breakfast', 'Halal Cuisine', 'Fitness Center', 'Reliable Wi-Fi'],
        summary: 'Modern business and family accommodation with quick road access toward Hatirjheel.',
        badge: 'Top Rated'
      },
      {
        id: 'dac-4',
        name: 'Baridhara Diplomatic Quiet Residence',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.4,
        district: 'Baridhara',
        distanceLabel: 'Adjacent to Jamuna Future Park',
        nightlyUsd: 78,
        amenities: ['Gated Security', 'Airport Pickup', 'Halal Meals', 'Backup Power'],
        summary: 'Peaceful tree-lined diplomatic block convenient for meetings and shopping.',
        badge: 'Quiet Stay'
      },
      {
        id: 'dac-5',
        name: 'Uttara Sector 7 Airport Value Hotel',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Uttara Sector 7',
        distanceLabel: '12 min to DAC International Terminal',
        nightlyUsd: 42,
        amenities: ['Airport Shuttle Options', 'Free Wi-Fi', 'Bangladeshi Breakfast', 'AC Rooms'],
        summary: 'Ideal for morning flights or overnight domestic connections bypassing downtown traffic.',
        badge: 'Airport Value'
      },
      {
        id: 'dac-6',
        name: 'Dhanmondi Lake Heritage 3-Star Inn',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.1,
        district: 'Dhanmondi Road 27',
        distanceLabel: 'Near Rabindra Sarobar & Universities',
        nightlyUsd: 35,
        amenities: ['Central Dhaka Access', '24-Hr Desk', 'Free Wi-Fi', 'Halal Cafes Nearby'],
        summary: 'Clean, friendly neighborhood lodging close to hospitals, cultural venues, and Old Dhaka access.',
        badge: 'Best Budget'
      }
    ]
  },
  {
    cityNames: ['london'],
    country: 'United Kingdom',
    overviewTip: 'Paddington, Bayswater, and Marylebone combine Zone 1 Underground convenience with abundant halal dining along nearby Edgware Road and Queensway.',
    listings: [
      {
        id: 'lon-1',
        name: 'Mayfair & Hyde Park 5-Star Classic',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.8,
        district: 'Mayfair / Park Lane',
        distanceLabel: 'Steps from Hyde Park & Bond St Tube',
        nightlyUsd: 410,
        amenities: ['Concierge Service', 'Halal Options Nearby', 'Marble Baths', 'Free Wi-Fi'],
        summary: 'Timeless London luxury overlooking Hyde Park with immediate Elizabeth and Central Line access.',
        badge: 'Hyde Park Luxury'
      },
      {
        id: 'lon-2',
        name: 'Marylebone / Edgware Rd Family Residence',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 4,
        guestScore: 4.6,
        district: 'Marylebone / Paddington',
        distanceLabel: '4 min walk to Edgware Road Halal Quarter',
        nightlyUsd: 265,
        amenities: ['Multi-Bed Suites', 'Kitchenette', 'Zone 1 Tube', 'Halal Dining Outside'],
        summary: 'Spacious Zone 1 family suites surrounded by London’s best halal Lebanese, Arabic, and South Asian eateries.',
        badge: 'Halal & Family'
      },
      {
        id: 'lon-3',
        name: 'South Kensington Museum Quarter 4-Star',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.6,
        district: 'South Kensington',
        distanceLabel: '300m to V&A & Natural History Museum',
        nightlyUsd: 215,
        amenities: ['Piccadilly Line Direct LHR', 'Boutique Design', 'Free Wi-Fi', 'Tea Lounge'],
        summary: 'Walk to world-class museums with single-train Piccadilly Line access straight from Heathrow.',
        badge: 'Museum Walk'
      },
      {
        id: 'lon-4',
        name: 'Bloomsbury British Museum Georgian Stay',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Bloomsbury / Russell Sq',
        distanceLabel: '250m to British Museum & King’s Cross',
        nightlyUsd: 185,
        amenities: ['Garden Square', 'Tube Access', 'Family Rooms', '24-Hr Desk'],
        summary: 'Charming Zone 1 townhouse architecture close to St Pancras Eurostar and Oxford Street.',
        badge: 'Zone 1 Value'
      },
      {
        id: 'lon-5',
        name: 'Paddington Station Express 3-Star Hotel',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Paddington',
        distanceLabel: '200m to Heathrow Express & Elizabeth Line',
        nightlyUsd: 118,
        amenities: ['Direct Heathrow Rail', 'Zone 1 Base', 'Free Wi-Fi', '24-Hr Reception'],
        summary: 'Efficient, clean central rooms minutes from four Tube lines and halal cafes along Praed Street.',
        badge: 'Best Transit Value'
      },
      {
        id: 'lon-6',
        name: 'Whitechapel / Aldgate East Modern Stay',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'East London / Aldgate',
        distanceLabel: '300m to Elizabeth Line & East London Mosque',
        nightlyUsd: 96,
        amenities: ['Elizabeth Line Direct LHR', '100% Halal Dining Close', 'Free Wi-Fi', 'Modern Design'],
        summary: 'Outstanding London budget value near Tower Bridge, Brick Lane, and vibrant halal restaurants.',
        badge: 'Budget Favorite'
      }
    ]
  },
  {
    cityNames: ['new york', 'nyc'],
    country: 'United States',
    overviewTip: 'Midtown puts you steps from Broadway and Fifth Avenue, while Upper West Side offers quieter family rooms near Central Park and Long Island City cuts nightly rates by 35%.',
    listings: [
      {
        id: 'nyc-1',
        name: 'Fifth Avenue & Central Park 5-Star Flagship',
        category: 'luxury',
        categoryLabel: '5-Star Luxury',
        stars: 5,
        guestScore: 4.8,
        district: 'Midtown / Central Park South',
        distanceLabel: 'Steps to Central Park & 5th Ave Subway',
        nightlyUsd: 495,
        amenities: ['Park View Options', '24-Hr Concierge', 'Fitness & Spa', 'Free Wi-Fi'],
        summary: 'Classic Manhattan elegance steps from Central Park, Fifth Avenue flagships, and express subways.',
        badge: '5th Ave Icon'
      },
      {
        id: 'nyc-2',
        name: 'Upper West Side Spacious Family Suites',
        category: 'family',
        categoryLabel: 'Family Suites',
        stars: 4,
        guestScore: 4.6,
        district: 'Upper West Side',
        distanceLabel: '300m to Central Park & Natural History Museum',
        nightlyUsd: 295,
        amenities: ['Larger Suite Layouts', 'Double Queen Beds', 'Quiet Tree-Lined Block', 'Subway 2 Min'],
        summary: 'Residential Manhattan atmosphere with genuinely roomy family suites and stroller-friendly avenues.',
        badge: 'Family Favorite'
      },
      {
        id: 'nyc-3',
        name: 'Bryant Park & Grand Central 4-Star Stay',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Midtown East / Bryant Park',
        distanceLabel: '250m to Grand Central Terminal & 6th Ave Halal Carts',
        nightlyUsd: 245,
        amenities: ['Express Subway Hub', 'Walk to Times Sq', 'Gym', 'Free Wi-Fi'],
        summary: 'Central Midtown accessibility within a quick walk of 53rd St halal food legends and Bryant Park.',
        badge: 'Central Hub'
      },
      {
        id: 'nyc-4',
        name: 'Lower Manhattan / Financial District Boutique',
        category: 'midrange',
        categoryLabel: '4-Star Mid-Range',
        stars: 4,
        guestScore: 4.5,
        district: 'Downtown / Fulton Center',
        distanceLabel: '200m to 9 Subway Lines & Brooklyn Bridge',
        nightlyUsd: 210,
        amenities: ['Multi-Line Subway Hub', 'Modern Rooms', '24-Hr Desk', 'Waterfront Walks'],
        summary: 'Quieter Manhattan evenings near Wall Street, Battery Park ferries, and Fulton Transit Center.',
        badge: 'Smart Midtown Alt'
      },
      {
        id: 'nyc-5',
        name: 'Long Island City Value 3-Star Subway Stay',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.3,
        district: 'Long Island City, Queens',
        distanceLabel: '1 Subway Stop (8 min) to Midtown Manhattan',
        nightlyUsd: 138,
        amenities: ['Larger Rooms', 'Lower Resort Fees', 'E/M/7 Subway Access', 'Free Wi-Fi'],
        summary: 'Generous square footage just across the East River at 35% below comparable Midtown rates.',
        badge: 'Best NYC Value'
      },
      {
        id: 'nyc-6',
        name: 'Brooklyn Downtown Transit Inn',
        category: 'budget',
        categoryLabel: 'Budget & Value',
        stars: 3,
        guestScore: 4.2,
        district: 'Downtown Brooklyn',
        distanceLabel: '15 min Subway to SoHo & Lower Manhattan',
        nightlyUsd: 129,
        amenities: ['Express Subways', 'Halal Dining Along Atlantic Ave', 'Free Wi-Fi', '24-Hr Desk'],
        summary: 'Practical NYC base close to Atlantic Avenue Middle Eastern eateries and Brooklyn Bridge Park.',
        badge: 'Budget Save'
      }
    ]
  }
];

export function getHotelResultsForCity(
  rawCityQuery: string,
  destinationCountryTip?: string
): {
  cityName: string;
  overviewTip: string;
  listings: HotelSearchListing[];
} {
  const cleanCity =
    rawCityQuery
      .replace(/\([A-Z]{3}\)/gi, '')
      .split(',')[0]
      .trim() || 'Makkah';
  const lower = cleanCity.toLowerCase();
  const fullLower = rawCityQuery.toLowerCase();

  const curated = CURATED_CITY_CATALOG.find((entry) =>
    entry.cityNames.some(
      (name) => lower === name || lower.includes(name) || fullLower.includes(name)
    )
  );

  if (curated) {
    return {
      cityName: cleanCity,
      overviewTip: curated.overviewTip,
      listings: curated.listings
    };
  }

  // Dynamic 6-property inventory generated cleanly for ANY city worldwide
  const dynamicListings: HotelSearchListing[] = [
    {
      id: `dyn-1-${lower}`,
      name: `${cleanCity} Central Landmark 5-Star Hotel`,
      category: 'luxury',
      categoryLabel: '5-Star Luxury',
      stars: 5,
      guestScore: 4.8,
      district: `${cleanCity} City Center`,
      distanceLabel: `Prime Central ${cleanCity} Promenade`,
      nightlyUsd: 265,
      amenities: ['24-Hr Concierge', 'Spa & Pool', 'Central Transit Access', 'Free Wi-Fi'],
      summary: `Premier 5-star accommodation right in the heart of ${cleanCity} near top cultural landmarks.`,
      badge: 'Luxury Choice'
    },
    {
      id: `dyn-2-${lower}`,
      name: `${cleanCity} Skyline Family Residence & Suites`,
      category: 'family',
      categoryLabel: 'Family Suites',
      stars: 4,
      guestScore: 4.7,
      district: `Downtown ${cleanCity}`,
      distanceLabel: `Close to Parks & Family Dining`,
      nightlyUsd: 175,
      amenities: ['Connecting Family Suites', 'Kitchenette Options', 'Free Cancellation Available', 'Elevators'],
      summary: `Spacious multi-bed suites and family rooms designed for comfortable stays in ${cleanCity}.`,
      badge: 'Family Suites'
    },
    {
      id: `dyn-3-${lower}`,
      name: `${cleanCity} Waterfront / Heritage 4-Star Boutique`,
      category: 'midrange',
      categoryLabel: '4-Star Mid-Range',
      stars: 4,
      guestScore: 4.6,
      district: `Historic Quarter, ${cleanCity}`,
      distanceLabel: `5 min walk to Cultural District`,
      nightlyUsd: 132,
      amenities: ['Breakfast Options', 'Walkable Attractions', 'Free Wi-Fi', '24-Hr Reception'],
      summary: `Atmospheric 4-star boutique property balancing character, walkability, and mid-range pricing.`,
      badge: 'Guest Favorite'
    },
    {
      id: `dyn-4-${lower}`,
      name: `${cleanCity} Metro Hub 4-Star Business Hotel`,
      category: 'midrange',
      categoryLabel: '4-Star Mid-Range',
      stars: 4,
      guestScore: 4.4,
      district: `${cleanCity} Rapid Transit Corridor`,
      distanceLabel: `250m to Main Rail / Metro Station`,
      nightlyUsd: 108,
      amenities: ['Fast Rail / Airport Links', 'High-Speed Wi-Fi', 'Gym Access', 'Luggage Storage'],
      summary: `Well-connected modern 4-star stay built for effortless sightseeing and airport transfers.`,
      badge: 'Transit Hub'
    },
    {
      id: `dyn-5-${lower}`,
      name: `${cleanCity} City Express Clean 3-Star Stay`,
      category: 'budget',
      categoryLabel: 'Budget & Value',
      stars: 3,
      guestScore: 4.3,
      district: `Central ${cleanCity} East`,
      distanceLabel: `Easy Public Transport Access`,
      nightlyUsd: 64,
      amenities: ['Clean Private Rooms', '24-Hr Front Desk', 'Free Wi-Fi', 'Daily Housekeeping'],
      summary: `Smart, well-reviewed 3-star stay maximizing comfort and cleanliness at a fair nightly price.`,
      badge: 'Best Value'
    },
    {
      id: `dyn-6-${lower}`,
      name: `${cleanCity} Airport & Stopover Value Lodge`,
      category: 'budget',
      categoryLabel: 'Budget & Value',
      stars: 3,
      guestScore: 4.1,
      district: `${cleanCity} Airport & Transit Zone`,
      distanceLabel: `Quick Airport & Highway Link`,
      nightlyUsd: 52,
      amenities: ['Late Check-In Ready', 'Free Wi-Fi', 'Airport Transfer Options', 'AC Rooms'],
      summary: `Convenient, affordable lodging for early departures, layovers, or budget-focused trips to ${cleanCity}.`,
      badge: 'Budget Save'
    }
  ];

  return {
    cityName: cleanCity,
    overviewTip:
      destinationCountryTip ||
      `Compare central landmark hotels, family suites, and transit-connected value stays in ${cleanCity}. Click any property below to view live room rates and instant availability on Agoda.`,
    listings: dynamicListings
  };
}
