import umrahPackingChecklistImg from '../assets/images/umrah_packing_checklist_1789949815620.jpg';

export interface BlogPost {
  slug: string;
  categorySlug: 'travel-guides' | 'food-culture' | 'umrah-travel' | 'travel-tips';
  categoryName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  summary: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  publishedDate: string; // ISO format e.g. 2026-09-13
  lastUpdatedDate: string;
  readingTime: string;
  heroImage: {
    url: string;
    alt: string;
    caption?: string;
  };
  tags: string[];
}

export const BLOG_CATEGORIES = [
  {
    id: 'travel-guides',
    name: 'Travel Guides',
    slug: 'travel-guides',
    description: 'Comprehensive, tested city and regional itineraries with practical logistical guidance.'
  },
  {
    id: 'food-culture',
    name: 'Food & Culture',
    slug: 'food-culture',
    description: 'Authentic culinary discoveries, halal dining recommendations, and neighborhood food walks.'
  },
  {
    id: 'umrah-travel',
    name: 'Umrah Travel',
    slug: 'umrah-travel',
    description: 'Respectful, step-by-step pilgrim planning, Haram transit blueprints, and sacred site ziyarat.'
  },
  {
    id: 'travel-tips',
    name: 'Travel Tips',
    slug: 'travel-tips',
    description: 'Actionable packing checklists, foreign currency advice, eSIM connectivity, and smart airfare strategies.'
  }
] as const;

export type BlogCategorySlug = typeof BLOG_CATEGORIES[number]['slug'];

export const MAKKAH_ARTICLE: BlogPost = {
  slug: 'makkah-travel-guide-first-time-visitors',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'Makkah Travel Guide for First-Time Visitors',
  metaTitle: 'Makkah Travel Guide for First-Time Visitors | Travel DuurDesh',
  metaDescription: 'Complete, respectful first-timer guide to visiting Makkah: Haram navigation, airport transit from Jeddah, hotel selection, halal dining, packing, and FAQs.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/makkah-travel-guide-first-time-visitors',
  summary: 'A comprehensive, practical, and respectful travel blueprint for first-time visitors to Makkah. Learn how to plan your journey, navigate transit from Jeddah, select accommodations near Masjid al-Haram, explore local dining, and prepare mentally and physically.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-09-13',
  lastUpdatedDate: '2026-09-13',
  readingTime: '12 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1600&q=85',
    alt: 'The sacred city of Makkah with the Grand Mosque Masjid al-Haram and Abraj Al Bait architecture',
    caption: 'Masjid al-Haram courtyard and surrounding holy sanctuary architecture in Makkah'
  },
  tags: ['Makkah', 'First-Time Visitors', 'Umrah Travel', 'Travel Guides', 'Saudi Arabia', 'Masjid al-Haram']
};

export const UMRAH_FIRST_TIME_ARTICLE: BlogPost = {
  slug: 'first-time-umrah-travel-guide',
  categorySlug: 'umrah-travel',
  categoryName: 'Umrah Travel',
  title: 'First-Time Umrah Travel Guide: What Every Traveler Should Know',
  metaTitle: 'First-Time Umrah Travel Guide | Travel DuurDesh',
  metaDescription: 'Planning your first Umrah? Explore practical travel preparation tips, packing advice, transportation considerations, accommodation planning, and useful guidance for your journey.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/umrah-travel/first-time-umrah-travel-guide',
  summary: 'A practical, respectful travel blueprint for pilgrims planning their first Umrah journey. Learn how to organize documents, choose realistic travel dates, pack essentials, plan transit between Makkah and Madinah, and avoid common travel pitfalls.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-09-13',
  lastUpdatedDate: '2026-09-13',
  readingTime: '14 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1600&q=85',
    alt: 'Travel preparation essentials for a first-time Umrah journey',
    caption: 'Pilgrim travelers planning their journey to the holy sanctuaries of Makkah and Madinah'
  },
  tags: ['Umrah Travel', 'First-Time Umrah', 'Pilgrim Planning', 'Makkah', 'Madinah', 'Travel Preparation']
};

export const UMRAH_PACKING_ARTICLE: BlogPost = {
  slug: 'what-to-pack-for-umrah',
  categorySlug: 'umrah-travel',
  categoryName: 'Umrah Travel',
  title: 'What to Pack for Umrah: A Practical Packing Checklist',
  metaTitle: 'What to Pack for Umrah: Complete Packing Checklist | Travel DuurDesh',
  metaDescription: 'Planning your Umrah trip? Use this practical packing checklist covering documents, clothing, personal items, electronics, travel essentials, and useful preparation tips.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/umrah-travel/what-to-pack-for-umrah',
  summary: 'Planning your Umrah trip? Use this practical packing checklist covering documents, clothing, personal items, electronics, travel essentials, and useful preparation tips.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-09-13',
  lastUpdatedDate: '2026-09-13',
  readingTime: '15 min read',
  heroImage: {
    url: umrahPackingChecklistImg,
    alt: 'Comprehensive Umrah packing checklist and travel essentials flat lay',
    caption: 'Essential packing checklist items for Umrah including Ihram garments, travel documents, prayer items, and toiletries'
  },
  tags: ['Umrah Travel', 'Umrah Packing Checklist', 'Pilgrim Travel', 'Makkah', 'Madinah', 'Travel Essentials']
};

export const MADINAH_ARTICLE: BlogPost = {
  slug: 'madinah-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'Madinah Travel Guide for First-Time Visitors',
  metaTitle: 'Madinah Travel Guide for First-Time Visitors | Travel DuurDesh',
  metaDescription: 'Planning a visit to Madinah? Explore practical travel planning tips, transportation, accommodation considerations, food, local etiquette, and useful advice for first-time visitors.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/madinah-travel-guide',
  summary: 'A comprehensive, practical, and respectful travel guide for first-time visitors to Madinah. Discover essential preparation tips, transit from Makkah and airports, accommodation areas, local dining, and respectful etiquette.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-09-28',
  lastUpdatedDate: '2026-09-28',
  readingTime: '15 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1600&q=85',
    alt: 'Madinah travel destination view for visitors',
    caption: 'The serene courtyard and minarets surrounding Al-Masjid an-Nabawi in Madinah'
  },
  tags: ['Madinah', 'First-Time Visitors', 'Travel Guides', 'Saudi Arabia', 'Al-Masjid an-Nabawi', 'Umrah Travel']
};

export const ALULA_ARTICLE: BlogPost = {
  slug: 'alula-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'AlUla Travel Guide: What Travelers Should Know',
  metaTitle: 'AlUla Travel Guide: What Travelers Should Know | Travel DuurDesh',
  metaDescription: 'Plan your AlUla trip with this practical travel guide covering ancient heritage, dramatic desert landscapes, trip planning, local culture, and responsible travel in Saudi Arabia.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/alula-travel-guide',
  summary: 'Plan your AlUla trip with this practical travel guide covering ancient heritage, dramatic desert landscapes, trip planning, local culture, and responsible travel in Saudi Arabia.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-10-14',
  lastUpdatedDate: '2026-10-14',
  readingTime: '16 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=85',
    alt: 'Dramatic sandstone desert landscape and ancient rock-cut tombs in AlUla, Saudi Arabia',
    caption: 'Monumental sandstone massifs and ancient Nabataean rock-carved tombs in the desert landscape of AlUla'
  },
  tags: ['AlUla', 'Hegra', 'Saudi Arabia', 'Travel Guides', 'Heritage', 'Desert Travel', 'Elephant Rock']
};

export const DUBAI_ARTICLE: BlogPost = {
  slug: 'dubai-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'Dubai Travel Guide: Best Places to Visit and How to Plan Your Trip',
  metaTitle: 'Dubai Travel Guide: Best Places to Visit and How to Plan Your Trip | Travel DuurDesh',
  metaDescription: 'Plan your Dubai trip with this practical travel guide covering famous attractions, historic neighborhoods, local culture, transportation, budgeting, and itinerary tips.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/dubai-travel-guide',
  summary: 'Plan your Dubai trip with this practical travel guide covering famous attractions, historic neighborhoods, local culture, transportation, budgeting, and itinerary tips.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-10-14',
  lastUpdatedDate: '2026-10-14',
  readingTime: '17 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85',
    alt: 'Burj Khalifa soaring above Downtown Dubai skyline and the Dubai Fountain lake',
    caption: 'Downtown Dubai skyline anchored by the iconic Burj Khalifa, lake promenades, and contemporary architecture'
  },
  tags: ['Dubai', 'UAE', 'Travel Guides', 'Burj Khalifa', 'Dubai Marina', 'Old Dubai', 'Desert Safari']
};

export const KUALA_LUMPUR_ARTICLE: BlogPost = {
  slug: 'kuala-lumpur-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'Kuala Lumpur Travel Guide: Best Places to Visit and How to Plan Your Trip',
  metaTitle: 'Kuala Lumpur Travel Guide: Best Places to Visit and How to Plan Your Trip | Travel DuurDesh',
  metaDescription: 'Plan your Kuala Lumpur trip with this practical travel guide covering famous landmarks, cultural neighborhoods, Malaysian food, transportation, budgeting, and itinerary tips.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/kuala-lumpur-travel-guide',
  summary: 'Plan your Kuala Lumpur trip with this practical travel guide covering famous landmarks, cultural neighborhoods, Malaysian food, transportation, budgeting, and itinerary tips.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-10-14',
  lastUpdatedDate: '2026-10-14',
  readingTime: '18 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=85',
    alt: 'Petronas Twin Towers illuminated against dusk skyline with tropical park greenery in Kuala Lumpur',
    caption: 'The iconic Petronas Twin Towers soaring above Kuala Lumpur City Centre and illuminated evening skylines'
  },
  tags: ['Kuala Lumpur', 'Malaysia', 'Travel Guides', 'Petronas Towers', 'Batu Caves', 'Halal Food', 'Bukit Bintang']
};

export const LONDON_ARTICLE: BlogPost = {
  slug: 'london-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'London Travel Guide: Best Places to Visit and How to Plan Your Trip',
  metaTitle: 'London Travel Guide: Best Places to Visit and How to Plan Your Trip | Travel DuurDesh',
  metaDescription: 'Plan your London trip with this practical travel guide covering iconic landmarks, museums, neighborhoods, public transportation, food, budgeting, and itinerary tips.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/london-travel-guide',
  summary: 'Plan your London trip with this practical travel guide covering iconic landmarks, museums, neighborhoods, public transportation, food, budgeting, and itinerary tips.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-10-15',
  lastUpdatedDate: '2026-10-15',
  readingTime: '19 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85',
    alt: 'Big Ben, Elizabeth Tower, and Westminster Bridge over the River Thames in London',
    caption: 'The historic Westminster waterfront with Elizabeth Tower and Big Ben overlooking the River Thames'
  },
  tags: ['London', 'United Kingdom', 'Travel Guides', 'Big Ben', 'Westminster', 'British Museum', 'Tower Bridge', 'Hyde Park']
};

export const ISTANBUL_ARTICLE: BlogPost = {
  slug: 'istanbul-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'Istanbul Travel Guide: Best Places to Visit, Things to Do, and Travel Tips',
  metaTitle: 'Istanbul Travel Guide: Best Places to Visit, Things to Do, and Travel Tips | Travel DuurDesh',
  metaDescription: 'Plan your trip to Istanbul with this comprehensive travel guide covering historic landmarks, Bosphorus ferries, neighborhoods, halal food, and travel tips.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/istanbul-travel-guide',
  summary: 'Plan your trip to Istanbul with this comprehensive travel guide covering historic landmarks, Bosphorus ferries, neighborhoods, halal food, and travel tips.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-10-15',
  lastUpdatedDate: '2026-10-15',
  readingTime: '21 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1600&q=85',
    alt: 'Panoramic view of Istanbul with Hagia Sophia and Sultanahmet minarets overlooking the Bosphorus strait',
    caption: 'Historic Sultanahmet skyline and the glittering waters of the Bosphorus at sunset'
  },
  tags: ['Istanbul', 'Türkiye', 'Travel Guides', 'Hagia Sophia', 'Blue Mosque', 'Bosphorus', 'Grand Bazaar', 'Halal Travel']
};

export const SINGAPORE_ARTICLE: BlogPost = {
  slug: 'singapore-travel-guide',
  categorySlug: 'travel-guides',
  categoryName: 'Travel Guides',
  title: 'Singapore Travel Guide: Best Places to Visit, Things to Do, and Travel Tips',
  metaTitle: 'Singapore Travel Guide: Best Places to Visit, Things to Do, and Travel Tips | Travel DuurDesh',
  metaDescription: 'Plan your Singapore trip with this practical travel guide covering iconic landmarks, Gardens by the Bay, cultural neighborhoods, halal dining, MRT transit, and itinerary tips.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-guides/singapore-travel-guide',
  summary: 'Plan your Singapore trip with this practical travel guide covering iconic landmarks, Gardens by the Bay, cultural neighborhoods, halal dining, MRT transit, and itinerary tips.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-10-18',
  lastUpdatedDate: '2026-10-18',
  readingTime: '20 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&q=85',
    alt: 'Marina Bay Sands skyline and waterfront illuminated at dusk in Singapore',
    caption: 'The iconic Marina Bay waterfront skyline anchored by Marina Bay Sands and illuminated city promenades'
  },
  tags: ['Singapore', 'Travel Guides', 'Marina Bay', 'Gardens by the Bay', 'Sentosa', 'Chinatown', 'Kampong Glam', 'Halal Food', 'MRT Transit']
};

export const COOKING_WHILE_TRAVELING_ARTICLE: BlogPost = {
  slug: 'cooking-while-traveling-airbnb-vacation-rental',
  categorySlug: 'travel-tips',
  categoryName: 'Travel Tips',
  title: 'Cooking While Traveling: How to Make Easy Meals in an Airbnb or Vacation Rental',
  metaTitle: 'Cooking While Traveling: Easy Airbnb Meals | Travel DuurDesh',
  metaDescription: 'Learn how to enjoy cooking while traveling in an Airbnb or vacation rental with kitchen checks, easy meal ideas, halal tips, and recipes from Noakhali Kitchen.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental',
  summary: 'A practical guide to cooking while traveling in an Airbnb, holiday apartment, or vacation rental—covering pre-booking kitchen checks, essential groceries, easy meals, halal ingredient tips, host etiquette, a 3-day meal plan, and recipe inspiration from Noakhali Kitchen.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-11-30',
  lastUpdatedDate: '2026-11-30',
  readingTime: '12 min read',
  heroImage: {
    url: '/assets/aistudio/image_2c69f66a.png',
    alt: 'Home cook smiling behind a marble kitchen island with fresh ingredients, cooktop, and Noakhali Kitchen sign on the wall',
    caption: 'Warm home-style cooking inspiration with Noakhali Kitchen makes preparing meals in an Airbnb or vacation apartment feel welcoming'
  },
  tags: [
    'Cooking While Traveling',
    'Airbnb Kitchen',
    'Vacation Rental Cooking',
    'Easy Meals While Traveling',
    'Halal Food While Traveling',
    'Bengali Recipes',
    'Travel Tips',
    'Noakhali Kitchen'
  ]
};

export const HALAL_FOOD_TRAVEL_ARTICLE: BlogPost = {
  slug: 'halal-food-while-traveling',
  categorySlug: 'travel-tips',
  categoryName: 'Travel Tips',
  title: 'Halal Food While Traveling: How to Find Halal Meals Around the World',
  metaTitle: 'Halal Food While Traveling: Global Guide | Travel DuurDesh',
  metaDescription: 'Find halal food while traveling abroad with restaurant questions, halal certification tips, grocery shopping advice, Airbnb meal ideas, and home-style recipes.',
  canonicalUrl: 'https://www.travelduurdesh.com/blog/travel-tips/halal-food-while-traveling',
  summary: 'A practical Muslim travel food guide for finding halal meals abroad—covering advance restaurant research, certification standards, key questions to ask, supermarket label reading, vacation apartment cooking, travel snacks, and Bengali recipe inspiration from Noakhali Kitchen.',
  author: {
    name: 'Travel DuurDesh Editorial Team',
    role: 'Editorial Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  publishedDate: '2026-11-30',
  lastUpdatedDate: '2026-11-30',
  readingTime: '12 min read',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85',
    alt: 'Freshly prepared grilled proteins, grains, and colorful seasonal vegetables served for a wholesome travel meal',
    caption: 'Planning ahead helps Muslim travelers discover nourishing halal meals and familiar home cooking around the world'
  },
  tags: [
    'Halal Food While Traveling',
    'Finding Halal Food Abroad',
    'Halal Travel Tips',
    'Halal Restaurants Overseas',
    'Muslim Travel Food Guide',
    'Halal Grocery Shopping',
    'Halal Food in Airbnb',
    'Bengali Recipes While Traveling',
    'Noakhali Kitchen'
  ]
};

export const BLOG_POSTS: BlogPost[] = [
  UMRAH_FIRST_TIME_ARTICLE,
  UMRAH_PACKING_ARTICLE,
  MAKKAH_ARTICLE,
  MADINAH_ARTICLE,
  ALULA_ARTICLE,
  DUBAI_ARTICLE,
  KUALA_LUMPUR_ARTICLE,
  LONDON_ARTICLE,
  ISTANBUL_ARTICLE,
  SINGAPORE_ARTICLE,
  COOKING_WHILE_TRAVELING_ARTICLE,
  HALAL_FOOD_TRAVEL_ARTICLE
];


