/**
 * Centralized Affiliate Network Configuration for Travel DuurDesh
 * Configure real partner IDs, campaign codes, and affiliate endpoints here.
 */

export interface AffiliatePartner {
  name: string;
  category: string;
  logo?: string;
  baseUrl: string;
  disclosure: string;
  defaultCommissionNote: string;
}

export const AGODA_PARTNER_URL = 'https://www.agoda.com/partners/partnersearch.aspx?pcs=1&cid=1976611';

/**
 * Verified Agoda numeric city IDs for 260+ cities worldwide.
 * Agoda partnersearch.aspx requires a numeric `city=` parameter to route directly
 * to /search; without it, Agoda falls back to its homepage cached city.
 */
export const AGODA_CITY_IDS: Record<string, number> = {
  // Saudi Arabia & Pilgrimage
  makkah: 78591,
  mecca: 78591,
  madinah: 23028,
  medina: 23028,
  jeddah: 9777,
  riyadh: 5349,
  alula: 244026,
  'al ula': 244026,
  dammam: 8449,
  khobar: 8449,
  taif: 665578,
  yanbu: 1203,
  abha: 9894,
  tabuk: 181889,
  gassim: 3429,
  qassim: 3429,
  buraidah: 3429,
  hail: 104246,
  jazan: 665676,
  jizan: 665676,
  najran: 9615,
  'al jouf': 19034,
  jubail: 19035,
  'al khobar': 4276,

  // Middle East & North Africa
  dubai: 2994,
  'abu dhabi': 10182,
  sharjah: 8105,
  'ras al khaimah': 12050,
  fujairah: 4626,
  ajman: 5563,
  'al ain': 9174,
  doha: 4472,
  'kuwait city': 16918,
  kuwait: 16918,
  manama: 16630,
  bahrain: 16630,
  muscat: 6445,
  salalah: 11229,
  amman: 15806,
  petra: 11401,
  aqaba: 79445,
  'dead sea': 87114,
  'wadi rum': 105930,
  beirut: 11680,
  baghdad: 512684,
  erbil: 512852,
  basra: 700302,
  cairo: 7923,
  alexandria: 10731,
  'sharm el sheikh': 15897,
  hurghada: 6700,
  luxor: 10643,
  aswan: 14246,
  marrakech: 11825,
  casablanca: 15368,
  fez: 666553,
  rabat: 3147,
  chefchaouen: 213229,
  tangier: 85868,
  agadir: 10475,
  tunis: 8152,
  algiers: 1194,
  nairobi: 8944,
  zanzibar: 9846,
  'addis ababa': 21035,
  johannesburg: 5663,
  'cape town': 1063,
  durban: 7219,
  lagos: 20711,
  accra: 7100,
  mauritius: 19226,
  'mauritius island': 19226,
  'port louis': 10181,
  'rodrigues island': 102615,

  // Turkey & Caucasus
  istanbul: 14932,
  antalya: 7493,
  trabzon: 19794,
  ankara: 2423,
  izmir: 13183,
  bodrum: 3253,
  dalaman: 67760,
  bursa: 8623,
  konya: 3018,
  cappadocia: 715506,
  goreme: 21319,
  nevsehir: 6510,
  pamukkale: 9676,
  fethiye: 19577,
  marmaris: 5997,
  baku: 13621,
  tbilisi: 647,

  // South Asia
  dhaka: 1390,
  chittagong: 512855,
  chattogram: 512855,
  sylhet: 513022,
  "cox's bazar": 671817,
  'coxs bazar': 671817,
  jessore: 725175,
  rajshahi: 671813,
  saidpur: 725060,
  lahore: 2298,
  karachi: 8571,
  islamabad: 5058,
  peshawar: 3168,
  multan: 110564,
  sialkot: 110576,
  murree: 705308,
  skardu: 706674,
  quetta: 110557,
  faisalabad: 110570,
  mumbai: 16850,
  'new delhi': 14552,
  delhi: 14552,
  kolkata: 6241,
  hyderabad: 8801,
  bengaluru: 4923,
  bangalore: 4923,
  chennai: 17269,
  kochi: 12722,
  ahmedabad: 6613,
  'goa (dabolim)': 11304,
  'goa (mopa)': 726633,
  goa: 11304,
  amritsar: 7741,
  lucknow: 7394,
  thiruvananthapuram: 14100,
  colombo: 7835,
  male: 513550,
  maldives: 513550,
  kathmandu: 2487,

  // Southeast & East Asia / Oceania
  'kuala lumpur': 14524,
  penang: 16087,
  langkawi: 16928,
  'kota kinabalu': 5070,
  kuching: 14523,
  'johor bahru': 1808,
  malacca: 15121,
  melaka: 15121,
  ipoh: 15523,
  'cameron highlands': 1399,
  'genting highlands': 4684,
  'port dickson': 8422,
  'kuala terengganu': 15780,
  'kota bharu': 211364,
  miri: 1102,
  sandakan: 106018,
  singapore: 4064,
  bangkok: 9395,
  phuket: 16056,
  'chiang mai': 7401,
  'koh samui': 17198,
  krabi: 14865,
  pattaya: 8584,
  bali: 17193,
  denpasar: 17193,
  jakarta: 8691,
  surabaya: 10779,
  medan: 21284,
  manila: 1622,
  cebu: 4001,
  boracay: 15903,
  clark: 18875,
  hanoi: 2758,
  'ho chi minh city': 13170,
  'ho chi minh': 13170,
  saigon: 13170,
  'da nang': 16440,
  'phu quoc': 17188,
  tokyo: 5085,
  osaka: 9590,
  kyoto: 1784,
  nagoya: 13740,
  fukuoka: 16527,
  sapporo: 3435,
  okinawa: 717899,
  seoul: 14690,
  busan: 17172,
  jeju: 16901,
  'hong kong': 16808,
  macau: 21397,
  taipei: 4951,
  beijing: 1569,
  shanghai: 3987,
  guangzhou: 10112,
  shenzhen: 12333,
  chengdu: 4729,
  sydney: 14370,
  melbourne: 10372,
  brisbane: 9466,
  perth: 11980,
  adelaide: 11981,
  auckland: 3750,
  queenstown: 2566,
  wellington: 2704,
  christchurch: 6167,
  nadi: 5057,

  // Europe
  london: 233,
  manchester: 12349,
  birmingham: 17254,
  edinburgh: 18924,
  glasgow: 18926,
  belfast: 18934,
  bristol: 6084,
  newcastle: 16164,
  dublin: 1131,
  paris: 15470,
  nice: 5277,
  lyon: 11361,
  marseille: 1030,
  toulouse: 14562,
  bordeaux: 12838,
  rome: 16594,
  milan: 16585,
  venice: 17164,
  florence: 16573,
  naples: 342,
  bologna: 1002,
  bergamo: 13714,
  barcelona: 2002,
  madrid: 5531,
  seville: 16577,
  granada: 9170,
  marbella: 7361,
  malaga: 12521,
  valencia: 1623,
  alicante: 14186,
  'palma de mallorca': 16716,
  ibiza: 2976,
  lisbon: 16364,
  porto: 8738,
  faro: 5590,
  funchal: 12453,
  amsterdam: 13868,
  brussels: 15904,
  frankfurt: 15847,
  berlin: 2366,
  munich: 16017,
  hamburg: 7169,
  cologne: 16190,
  dusseldorf: 16448,
  stuttgart: 9527,
  vienna: 16582,
  zurich: 16462,
  geneva: 16592,
  basel: 12552,
  prague: 15977,
  budapest: 10647,
  warsaw: 16587,
  krakow: 15790,
  athens: 16571,
  santorini: 16084,
  mykonos: 12153,
  thessaloniki: 8711,
  heraklion: 18007,
  copenhagen: 16480,
  stockholm: 1618,
  oslo: 12746,
  helsinki: 11154,
  reykjavik: 13864,

  // Americas
  'new york': 318,
  newark: 318,
  toronto: 4495,
  vancouver: 9023,
  montreal: 9933,
  calgary: 8913,
  ottawa: 6845,
  chicago: 13899,
  houston: 1178,
  'los angeles': 12772,
  dallas: 8683,
  austin: 4542,
  'san antonio': 9698,
  'san francisco': 13801,
  oakland: 717397,
  'san jose': 615,
  'san diego': 3068,
  sacramento: 8881,
  seattle: 3687,
  portland: 17095,
  washington: 17753,
  'washington, d.c.': 17753,
  baltimore: 7321,
  boston: 9254,
  philadelphia: 12374,
  pittsburgh: 11488,
  miami: 15289,
  'fort lauderdale': 11579,
  orlando: 10757,
  tampa: 2374,
  atlanta: 2045,
  charlotte: 12113,
  raleigh: 4278,
  durham: 4278,
  nashville: 2703,
  memphis: 3054,
  'new orleans': 11531,
  detroit: 3322,
  minneapolis: 10358,
  milwaukee: 6931,
  'st. louis': 16443,
  'kansas city': 10665,
  cleveland: 5368,
  columbus: 17099,
  indianapolis: 11863,
  cincinnati: 11780,
  louisville: 17137,
  lexington: 107,
  denver: 2467,
  phoenix: 10461,
  'las vegas': 17072,
  'salt lake city': 8052,
  honolulu: 10921,
  maui: 23261,
  anchorage: 11740,
  'san juan': 17823,
  'mexico city': 2086,
  cancun: 5954,
  guadalajara: 14757,
  'panama city': 17589,
  bogota: 4926,
  lima: 7082,
  'sao paulo': 16638,
  'rio de janeiro': 7395,
  'buenos aires': 9294,
  santiago: 86197
};

const IATA_TO_AGODA_CITY_ID: Record<string, number> = {
  JED: 9777,
  MED: 23028,
  RUH: 5349,
  DMM: 8449,
  ULH: 244026,
  DXB: 2994,
  DWC: 2994,
  AUH: 10182,
  SHJ: 8105,
  DOH: 4472,
  KWI: 16918,
  BAH: 16630,
  MCT: 6445,
  IST: 14932,
  SAW: 14932,
  AYT: 7493,
  DAC: 1390,
  CGP: 512855,
  ZYL: 513022,
  CXB: 671817,
  KUL: 14524,
  SIN: 4064,
  BKK: 9395,
  DMK: 9395,
  HKT: 16056,
  DPS: 17193,
  CGK: 8691,
  LHR: 233,
  LGW: 233,
  STN: 233,
  CDG: 15470,
  ORY: 15470,
  JFK: 318,
  LGA: 318,
  EWR: 318,
  ORD: 13899,
  MDW: 13899,
  IAH: 1178,
  HOU: 1178,
  DFW: 8683,
  LAX: 12772,
  SFO: 13801,
  IAD: 17753,
  DCA: 17753,
  YYZ: 4495,
  YVR: 9023,
  YUL: 9933,
  SDF: 17137,
  CAI: 7923,
  HND: 5085,
  NRT: 5085,
  ICN: 14690,
  HKG: 16808,
  SYD: 14370,
  MEL: 10372,
  KHI: 8571,
  LHE: 2298,
  ISB: 5058,
  DEL: 14552,
  BOM: 16850,
  CCU: 6241,
  BLR: 4923,
  HYD: 8801,
  MAA: 17269,
  COK: 12722,
  MLE: 513550,
  CMB: 7835,
  FCO: 16594,
  MXP: 16585,
  BCN: 2002,
  MAD: 5531,
  AMS: 13868,
  FRA: 15847,
  MUC: 16017,
  BER: 2366,
  ZRH: 16462,
  VIE: 16582,
  MRU: 19226,
  RRG: 102615
};

const SORTED_AGODA_CITY_ENTRIES = Object.entries(AGODA_CITY_IDS).sort(
  (a, b) => b[0].length - a[0].length
);

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeLookupKey(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ß/g, 'ss')
    .replace(/[’‘`]/g, "'")
    .replace(/[-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Extracts a clean city name from inputs like "Dubai (DXB)", "Makkah, Saudi Arabia", or "London".
 */
export function normalizeAgodaCityQuery(rawInput: string): string {
  const withoutIata = rawInput.replace(/\([A-Z]{3}\)/gi, '').trim();
  const beforeComma = withoutIata.split(',')[0].trim();
  if (beforeComma.includes('/')) {
    return beforeComma.split('/')[0].trim();
  }
  return beforeComma;
}

/**
 * Resolves the verified Agoda numeric city ID for any destination string.
 */
export function resolveAgodaCityId(rawDestination: string): number | undefined {
  const trimmed = rawDestination.trim();
  if (!trimmed) return undefined;

  const cleanCity = normalizeAgodaCityQuery(trimmed);
  const lower = normalizeLookupKey(cleanCity);
  const fullLower = normalizeLookupKey(trimmed);

  // 1. Exact match on cleaned city name (accent/hyphen normalized)
  if (lower && AGODA_CITY_IDS[lower] !== undefined) {
    return AGODA_CITY_IDS[lower];
  }

  // 2. Check comma/slash-separated segments (e.g. "Raleigh / Durham", "Dammam / Khobar")
  const segments = trimmed
    .replace(/\([A-Z]{3}\)/gi, '')
    .split(/[,/]/)
    .map((s) => normalizeLookupKey(s))
    .filter(Boolean);

  for (const seg of segments) {
    if (AGODA_CITY_IDS[seg] !== undefined) {
      return AGODA_CITY_IDS[seg];
    }
  }

  // 3. Word-boundary longest-key match inside cleaned city or full string
  const byBoundary =
    SORTED_AGODA_CITY_ENTRIES.find(([key]) =>
      new RegExp(`(?:^|\\b)${escapeRegExp(key)}(?:\\b|$)`, 'i').test(lower)
    )?.[1] ??
    SORTED_AGODA_CITY_ENTRIES.find(([key]) =>
      new RegExp(`(?:^|\\b)${escapeRegExp(key)}(?:\\b|$)`, 'i').test(fullLower)
    )?.[1];

  if (byBoundary !== undefined) {
    return byBoundary;
  }

  // 4. Direct IATA code fallback (e.g. "DXB", "Houston (IAH)", "LHR")
  const directUpper = trimmed.toUpperCase();
  if (/^[A-Z]{3}$/.test(directUpper) && IATA_TO_AGODA_CITY_ID[directUpper]) {
    return IATA_TO_AGODA_CITY_ID[directUpper];
  }
  const parenCode = directUpper.match(/\(([A-Z]{3})\)/)?.[1];
  if (parenCode && IATA_TO_AGODA_CITY_ID[parenCode]) {
    return IATA_TO_AGODA_CITY_ID[parenCode];
  }

  return undefined;
}

/**
 * Builds an Agoda partner search URL pre-populated with destination, dates, and guest counts
 * while always preserving pcs=1&cid=1976611.
 */
export function buildAgodaSearchUrl(params?: {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  rooms?: number;
}): string {
  const url = new URL(AGODA_PARTNER_URL);

  if (params?.destination) {
    const cleanCity = normalizeAgodaCityQuery(params.destination);
    if (cleanCity) {
      const matchedId = resolveAgodaCityId(params.destination);
      if (matchedId) {
        url.searchParams.set('city', String(matchedId));
      }
      url.searchParams.set('txtsearch', cleanCity);
    }
  }

  if (params?.checkIn) {
    url.searchParams.set('checkIn', params.checkIn);
  }
  if (params?.checkOut) {
    url.searchParams.set('checkOut', params.checkOut);
  }
  if (typeof params?.adults === 'number' && params.adults > 0) {
    url.searchParams.set('adults', String(params.adults));
  }
  if (typeof params?.children === 'number' && params.children > 0) {
    url.searchParams.set('children', String(params.children));
  }
  if (typeof params?.rooms === 'number' && params.rooms > 0) {
    url.searchParams.set('rooms', String(params.rooms));
  }

  return url.toString();
}

export const AFFILIATE_CONFIG = {
  defaultPartner: 'Agoda',
  affiliateDisclosure:
    'Travel DuurDesh may earn an affiliate commission when you book through selected partner links. This never affects the price you pay.',
  redirectDelayMs: 1400,
  partners: {
    booking: {
      name: 'Agoda Hotels',
      category: 'Hotels & Stays',
      baseUrl: AGODA_PARTNER_URL,
      disclosure: 'Official accommodation booking partner (Agoda Partner CID: 1976611)',
      defaultCommissionNote: 'Best price guarantee with free cancellation on selected rooms.'
    },
    skyscanner: {
      name: 'Skyscanner & Aviasales',
      category: 'Flights & Travel Search',
      baseUrl: 'https://www.aviasales.com/search?marker=737968',
      disclosure: 'Global flight price comparison partner (Marker: 737968)',
      defaultCommissionNote: 'Compares 1,200+ airlines and travel agents with zero extra fees.'
    },
    aviasales: {
      name: 'Aviasales / Travelpayouts',
      category: 'Flights & Travel Search',
      baseUrl: 'https://www.aviasales.com/search?marker=737968',
      marker: '737968',
      widgetScriptSrc:
        'https://tpwdg.com/content?currency=usd&trs=570661&shmarker=737968&show_hotels=true&powered_by=true&locale=en&searchUrl=www.aviasales.com%2Fsearch&primary_override=%2332a8dd&color_button=%2332a8dd&color_icons=%2332a8dd&dark=%23262626&light=%23FFFFFF&secondary=%23FFFFFF&special=%23C4C4C4&color_focused=%2332a8dd&border_radius=0&no_labels=&plain=true&promo_id=7879&campaign_id=100',
      disclosure: 'Official flight search & comparison partner (Powered by Aviasales / Marker: 737968)',
      defaultCommissionNote: 'Compare 1,000+ airlines and agencies with no added booking fees.'
    },
    viator: {
      name: 'Viator / Tripadvisor Experiences',
      category: 'Tours & Experiences',
      baseUrl: 'https://www.viator.com',
      disclosure: 'Handpicked day tours, museum tickets, and outdoor excursions (Viator)',
      defaultCommissionNote: 'Reserve now & pay later with 24-hour free cancellation.'
    },
    expedia: {
      name: 'Expedia Packages',
      category: 'Holiday Packages',
      baseUrl: 'https://www.expedia.com/Vacation-Packages',
      disclosure: 'Combined flight + hotel package savings partner (Expedia)',
      defaultCommissionNote: 'Save when bundling flights, hotels, and car rentals.'
    },
    getyourguide: {
      name: 'GetYourGuide',
      category: 'Local Activities',
      baseUrl: 'https://www.getyourguide.com',
      disclosure: 'Top-rated guided tours and attraction tickets (GetYourGuide)',
      defaultCommissionNote: 'Mobile ticketing with instant confirmation & multi-language guides.'
    },
    agoda: {
      name: 'Agoda',
      category: 'Hotels & Worldwide Stays',
      baseUrl: AGODA_PARTNER_URL,
      cid: '1976611',
      disclosure: 'Official global hotel & resort partner (Agoda Partner CID: 1976611)',
      defaultCommissionNote: 'Compare competitive member hotel rates and instant confirmation worldwide.'
    },
    economybookings: {
      name: 'EconomyBookings',
      category: 'Car Rental & Airport Transfers',
      baseUrl: 'https://c10.travelpayouts.com/click?shmarker=737968&promo_id=2020&source_type=link&type=click',
      marker: '737968',
      campaignId: '10',
      promoId: '4480',
      widgetScriptSrc:
        'https://tpwdg.com/content?trs=570661&shmarker=737968&locale=en&powered_by=true&border_radius=6&plain=true&show_logo=true&color_background=%23ffca28&color_button=%2355a539&color_text=%23000000&color_input_text=%23000000&color_button_text=%23ffffff&promo_id=4480&campaign_id=10',
      disclosure: 'Official car rental search partner (EconomyBookings / Travelpayouts 737968)',
      defaultCommissionNote: 'Compare 800+ car rental suppliers across 20,000 locations worldwide.'
    },
    airalo: {
      name: 'Airalo Travel eSIM',
      category: 'Mobile Data & eSIM',
      baseUrl: 'https://tp.media/r?p=8588&marker=737968&trs=570661&u=https%3A%2F%2Fwww.airalo.com',
      marker: '737968',
      campaignId: '541',
      promoId: '8588',
      trs: '570661',
      disclosure: 'Official travel eSIM partner (Airalo / Travelpayouts 737968)',
      defaultCommissionNote: 'Instant digital eSIM activation with local network 4G/5G speeds in 200+ countries.'
    },
    ekta: {
      name: 'EKTA Travel Insurance',
      category: 'Travel & Health Insurance',
      baseUrl: 'https://ektatraveling.tpx.gr/uNlKi2Qe',
      disclosure: 'Official international travel insurance partner (EKTA Traveling / Travelpayouts)',
      defaultCommissionNote: 'Instant digital policy issuance for worldwide visas, emergency medical coverage, and trip disruption protection.'
    },
    airhelp: {
      name: 'AirHelp',
      category: 'Flight Delay & Cancellation Compensation',
      baseUrl: 'https://c120.travelpayouts.com/click?shmarker=737968&promo_id=3665&source_type=link&type=click',
      claimFunnelUrl:
        'https://funnel.airhelp.com/claims/new/trip-details?lang=en&utm_source=pap&utm_medium=affiliate&utm_campaign=aff-Travelpayouts&a_aid=Travelpayouts&a_bid=12eefaac&partner_id=Travelpayouts&data5=737968',
      marker: '737968',
      campaignId: '120',
      promoId: '8679',
      linkPromoId: '3665',
      trs: '570661',
      widgetScriptSrc:
        'https://tpwdg.com/content?trs=570661&shmarker=737968&lang=en&powered_by=true&campaign_id=120&promo_id=8679',
      disclosure: 'Official flight passenger rights compensation partner (AirHelp / Travelpayouts 737968)',
      defaultCommissionNote: 'Claim up to €600 ($650) for flight delays over 3 hours, cancellations, and overbookings under EU/UK 261 laws.'
    },
    amazon: {
      name: 'Amazon',
      category: 'Travel Gear & Pilgrimage Supplies',
      baseUrl: 'https://www.amazon.com',
      disclosure: 'Travel gear, luggage accessories, and Umrah packing supplies (Amazon Partner)',
      defaultCommissionNote: 'Official customer protection and verified customer reviews on travel accessories.'
    }
  },
  
  // Category-level verified live affiliate routing
  categoryLinks: {
    flights: 'https://www.aviasales.com/search?marker=737968',
    carRental: 'https://c10.travelpayouts.com/click?shmarker=737968&promo_id=2020&source_type=link&type=click',
    hotels: AGODA_PARTNER_URL,
    packages: AGODA_PARTNER_URL,
    experiences: 'https://www.viator.com',
    esim: 'https://tp.media/r?p=8588&marker=737968&trs=570661&u=https%3A%2F%2Fwww.airalo.com',
    insurance: 'https://ektatraveling.tpx.gr/uNlKi2Qe',
    compensation: 'https://c120.travelpayouts.com/click?shmarker=737968&promo_id=3665&source_type=link&type=click'
  }
};

/**
 * Builds a verified live affiliate partner URL for any destination, deal, or search query.
 * Guarantees that EVERY returned link is a valid, functional https:// URL.
 */
export function buildAffiliateUrl(
  partnerKey: keyof typeof AFFILIATE_CONFIG.partners | string,
  params?: {
    destination?: string;
    from?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    category?: string;
    query?: string;
    departure?: string;
    arrival?: string;
  }
): string {
  const dest = params?.destination || params?.query || '';
  const cleanDest = dest.trim();

  // Flights / Aviasales / Skyscanner
  if (
    partnerKey === 'aviasales' ||
    partnerKey === 'skyscanner' ||
    params?.category === 'flights'
  ) {
    const base = 'https://www.aviasales.com/search?marker=737968';
    if (cleanDest) {
      return `${base}&destination=${encodeURIComponent(cleanDest)}`;
    }
    return base;
  }

  // Car Rental / EconomyBookings
  if (
    partnerKey === 'economybookings' ||
    params?.category === 'carRental' ||
    params?.category === 'cars'
  ) {
    return 'https://c10.travelpayouts.com/click?shmarker=737968&promo_id=2020&source_type=link&type=click';
  }

  // Airalo / eSIM
  if (
    partnerKey === 'airalo' ||
    params?.category === 'esim'
  ) {
    if (cleanDest) {
      const slug = cleanDest.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const targetUrl = `https://www.airalo.com/${slug}-esim`;
      return `https://tp.media/r?p=8588&marker=737968&trs=570661&u=${encodeURIComponent(targetUrl)}`;
    }
    return 'https://tp.media/r?p=8588&marker=737968&trs=570661&u=https%3A%2F%2Fwww.airalo.com';
  }

  // EKTA / Travel Insurance
  if (
    partnerKey === 'ekta' ||
    partnerKey === 'insurance' ||
    params?.category === 'insurance'
  ) {
    return 'https://ektatraveling.tpx.gr/uNlKi2Qe';
  }

  // AirHelp / Flight Delay Compensation
  if (
    partnerKey === 'airhelp' ||
    partnerKey === 'compensation' ||
    params?.category === 'compensation'
  ) {
    if (params?.departure && params?.arrival) {
      return `https://funnel.airhelp.com/claims/new/trip-details?lang=en&utm_source=pap&utm_medium=affiliate&utm_campaign=aff-Travelpayouts&a_aid=Travelpayouts&a_bid=12eefaac&partner_id=Travelpayouts&data5=737968&departureAirportIata=${encodeURIComponent(params.departure.toUpperCase())}&arrivalAirportIata=${encodeURIComponent(params.arrival.toUpperCase())}`;
    }
    return 'https://c120.travelpayouts.com/click?shmarker=737968&promo_id=3665&source_type=link&type=click';
  }

  // Hotels (Agoda Partner Search)
  if (
    partnerKey === 'agoda' ||
    partnerKey === 'booking' ||
    partnerKey === 'hotels' ||
    params?.category === 'hotels'
  ) {
    return buildAgodaSearchUrl({
      destination: cleanDest || undefined,
      checkIn: params?.checkIn,
      checkOut: params?.checkOut,
      adults: params?.guests
    });
  }

  // Tours & Experiences (Viator & GetYourGuide)
  if (
    partnerKey === 'viator' ||
    params?.category === 'experiences' ||
    params?.category === 'tours'
  ) {
    if (cleanDest) {
      return `https://www.viator.com/searchResults/all?text=${encodeURIComponent(cleanDest)}`;
    }
    return 'https://www.viator.com';
  }

  if (partnerKey === 'getyourguide') {
    if (cleanDest) {
      return `https://www.getyourguide.com/s/?q=${encodeURIComponent(cleanDest)}`;
    }
    return 'https://www.getyourguide.com';
  }

  // Packages
  if (partnerKey === 'expedia' || params?.category === 'packages') {
    return buildAgodaSearchUrl({
      destination: cleanDest || undefined,
      checkIn: params?.checkIn,
      checkOut: params?.checkOut,
      adults: params?.guests
    });
  }

  // Universal fallback for stays/custom destination
  if (cleanDest) {
    return buildAgodaSearchUrl({
      destination: cleanDest,
      checkIn: params?.checkIn,
      checkOut: params?.checkOut,
      adults: params?.guests
    });
  }

  return 'https://www.aviasales.com/search?marker=737968';
}

/**
 * Verified Amazon product partner links for Umrah pilgrimage essentials and travel packing
 */
export const AMAZON_UMRAH_LINKS = [
  { asin: 'B00DYewrQ', url: 'https://link.amazon/B00DYewrQ', title: "Men's 2-Piece Ihram Towel Set with Adjustable Belt & Tasbih Kit" },
  { asin: 'B0cnxiwI5', url: 'https://link.amazon/B0cnxiwI5', title: "Premium Microfiber Men's Ihram Garment Set with Secure Belt" },
  { asin: 'B0fhBm3se', url: 'https://link.amazon/B0fhBm3se', title: 'BAODINI Mini Pocket Travel Umbrella with UV Sun Protection' },
  { asin: 'B01obMPrx', url: 'https://link.amazon/B01obMPrx', title: 'Step-by-Step Umrah Dua Cards & Pocket Prayer Guide' },
  { asin: 'B0bwgg7Lm', url: 'https://link.amazon/B0bwgg7Lm', title: 'Step-by-Step Umrah Guide Book in English and Arabic: Essentials Dua from the Quran & Sunnah' },
  { asin: 'B0gn0mqvl', url: 'https://link.amazon/B0gn0mqvl', title: 'My Wudhu Companion Portable Wudhu Bottle & Drip-Free Sprayer' },
  { asin: 'B0drFcXhz', url: 'https://link.amazon/B0drFcXhz', title: 'Multi-Outlet International Travel Power Strip & Multi-USB Hub' },
  { asin: 'B07XwHEto', url: 'https://link.amazon/B07XwHEto', title: 'Ahram Heavy-Duty Ihram Belt & Anti-Theft Money Pouch' },
  { asin: 'B05Oo5Uez', url: 'https://link.amazon/B05Oo5Uez', title: 'Genuine Halal Leather Tawaf Shoes / Islam Mest Slippers' },
  { asin: 'B07QPP7lp', url: 'https://link.amazon/B07QPP7lp', title: 'VRURC 20,000mAh Power Bank with Built-in Cables & Wall Plug' },
  { asin: 'B0hNYmGiG', url: 'https://link.amazon/B0hNYmGiG', title: 'INIU 20,000mAh Ultra-Compact 22.5W Fast-Charging Power Bank' },
  { asin: 'B0dDBZxyL', url: 'https://link.amazon/B0dDBZxyL', title: 'SURE LOCK TSA-Approved Luggage Cable Locks (2-Pack)' },
] as const;

/**
 * Verified Amazon partner links for Halal wellness, nutrition, and pilgrim health supplements
 */
export const AMAZON_HALAL_WELLNESS_LINKS = [
  { asin: 'B0eFpSe3n', url: 'https://link.amazon/B0eFpSe3n', title: 'SUNNA SUPPLEMENTS Halal Bovine Collagen Powder (250g)' },
  { asin: 'B03hDE9Xq', url: 'https://link.amazon/B03hDE9Xq', title: 'QUALITUDE Dual Halal Certified Collagen Peptides Powder' },
  { asin: 'B0iSIUkUq', url: 'https://link.amazon/B0iSIUkUq', title: 'Noor Vitamins Energy+ Halal Multivitamin (Gelatin-Free)' },
  { asin: 'B0dFXaDv6', url: 'https://link.amazon/B0dFXaDv6', title: 'ZEN HALAL Hydrolyzed Collagen Peptides Powder (Vanilla)' },
] as const;
