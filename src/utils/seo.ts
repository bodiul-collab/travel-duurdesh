import umrahPackingChecklistImg from '../assets/images/umrah_packing_checklist_1789949815620.jpg';

export interface RouteSEOConfig {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: object[];
}

export const BASE_URL = 'https://www.travelduurdesh.com';
export const DEFAULT_OG_IMAGE = 'https://www.travelduurdesh.com/og-image.jpg';

// Common Organization Schema
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'Travel DuurDesh',
  url: BASE_URL,
  logo: `${BASE_URL}/favicon.svg`,
  email: 'contact@travelduurdesh.com',
  sameAs: [
    'https://www.facebook.com/profile.php?id=61595005486315',
    'https://youtube.com/@travelduurdesh?si=VDUMHptczah8ZU9w',
    'https://www.pinterest.com/travelduurdesh/'
  ],
  description: 'Global travel companion, dedicated Umrah pilgrimage guides, flight and hotel comparison, authentic halal culinary directory, and interactive trip utilities.'
};

// Common WebSite Schema
export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  name: 'Travel DuurDesh',
  url: BASE_URL,
  inLanguage: 'en',
  publisher: {
    '@id': `${BASE_URL}/#organization`
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: `${BASE_URL}/#destinations`,
    'query-input': 'required name=search_term_string'
  }
};

export const SEO_PAGES: Record<string, RouteSEOConfig> = {
  home: {
    title: 'Travel DuurDesh | Travel Guides, Umrah & Trip Planning',
    description: 'Explore travel guides, Umrah advice, destinations, flight and hotel deals, halal food guides, and free travel tools with Travel DuurDesh.',
    canonicalUrl: `${BASE_URL}/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA]
  },
  flights: {
    title: 'Compare Flights & Umrah Airfares | Travel DuurDesh',
    description: 'Compare flights and Umrah airfares to destinations worldwide, including Jeddah and Madinah. Find routes, fares and travel options in one place.',
    canonicalUrl: `${BASE_URL}/flights`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Flights & Airfares', item: `${BASE_URL}/flights` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Global Flights & Airfare Search',
        url: `${BASE_URL}/flights`,
        description: 'Comprehensive flight comparison engine covering domestic, international, and pilgrim routes worldwide.'
      }
    ]
  },
  hotels: {
    title: 'Hotels Worldwide & Makkah Stays | Travel DuurDesh',
    description: 'Find hotels worldwide, including Makkah and Madinah stays near the Haramain, plus accommodations in Dubai, Istanbul, London and other popular destinations.',
    canonicalUrl: `${BASE_URL}/hotels`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Hotels', item: `${BASE_URL}/hotels` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Worldwide Hotel & Accommodation Directory',
        url: `${BASE_URL}/hotels`,
        description: 'Selected hotels, family suites, luxury high-rises, and budget pilgrim stays within walking distance of sacred mosques.'
      }
    ]
  },
  umrah: {
    title: 'Complete Umrah Guide for Pilgrims | Travel DuurDesh',
    description: 'Comprehensive, authentic step-by-step guide to performing Umrah in Makkah and visiting Madinah. Includes Ihram rules, Tawaf, Sa’i, Nusuk app permits, and travel advice.',
    canonicalUrl: `${BASE_URL}/umrah`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Umrah Pilgrims Guide', item: `${BASE_URL}/umrah` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Complete Umrah Guide for Pilgrims',
        description: 'Comprehensive pilgrim handbook covering spiritual preparation, Ihram, Tawaf, Sa’i, Tahallul, Haramain High-Speed Train, and Madinah visitation.',
        author: { '@type': 'Organization', name: 'Travel DuurDesh Editorial Team' },
        publisher: { '@id': `${BASE_URL}/#organization` },
        mainEntityOfPage: `${BASE_URL}/umrah`
      }
    ]
  },
  food: {
    title: 'Global Halal Food & Culinary Travel Guide | Travel DuurDesh',
    description: 'Discover authentic halal cuisine and street food traditions across Makkah, Madinah, Dubai, Istanbul, Kuala Lumpur, and Dhaka with verified dining tips and pilgrim nutrition advice.',
    canonicalUrl: `${BASE_URL}/food`,
    ogType: 'article',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Food & Travel', item: `${BASE_URL}/food` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Global Halal Food & Culinary Travel Experiences',
        description: 'Curated guide to authentic street food, traditional dining etiquette, and wholesome pilgrim meals worldwide.',
        author: { '@type': 'Organization', name: 'Travel DuurDesh Editorial Team' },
        publisher: { '@id': `${BASE_URL}/#organization` },
        mainEntityOfPage: `${BASE_URL}/food`
      }
    ]
  },
  tools: {
    title: 'Free Travel Tools: Currency Converter, Budget Predictor & Visa Checker | Travel DuurDesh',
    description: 'Interactive travel tools: real-time foreign currency converter, itemized Umrah & vacation budget predictor, visa requirement checker, packing checklist, and Airalo eSIM data plans.',
    canonicalUrl: `${BASE_URL}/tools`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel Tools', item: `${BASE_URL}/tools` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Travel DuurDesh Smart Trip Utilities',
        applicationCategory: 'TravelApplication',
        operatingSystem: 'All',
        url: `${BASE_URL}/tools`,
        description: 'Live currency exchange rates, trip budget calculator, seasonal weather forecasts, visa information, and packing checklists.'
      }
    ]
  },
  destinations: {
    title: 'Travel Destination Guides: Countries & Iconic Cities | Travel DuurDesh',
    description: 'In-depth travel guides for Bangladesh, Malaysia, Turkey, USA, UK, Makkah, AlUla, Dubai, Istanbul, New York, London, Kuala Lumpur, and Dhaka with itineraries, transit, and local tips.',
    canonicalUrl: `${BASE_URL}/destinations`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` }
        ]
      }
    ]
  },
  about: {
    title: 'About Travel DuurDesh | Our Mission, Editorial Standards & Global Team',
    description: 'Learn about Travel DuurDesh: our mission to simplify international travel and Umrah pilgrimages, our ethical editorial standards, affiliate transparency, and traveler commitment.',
    canonicalUrl: `${BASE_URL}/about`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${BASE_URL}/about` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Travel DuurDesh',
        url: `${BASE_URL}/about`,
        description: 'Detailed overview of Travel DuurDesh, our founding vision, travel philosophy, and editorial independence.'
      }
    ]
  },
  contact: {
    title: 'Contact Travel DuurDesh | Traveler Support & Editorial Inquiries',
    description: 'Get in touch with Travel DuurDesh. Reach our team via contact@travelduurdesh.com for travel inquiries, guide suggestions, partnership questions, and support.',
    canonicalUrl: `${BASE_URL}/contact`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${BASE_URL}/contact` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Travel DuurDesh',
        url: `${BASE_URL}/contact`,
        mainEntity: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          email: 'contact@travelduurdesh.com',
          url: BASE_URL
        }
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy | Travel DuurDesh',
    description: 'Official Privacy Policy for Travel DuurDesh. Learn how we respect and protect your data, privacy rights, cookie usage, and security across travelduurdesh.com.',
    canonicalUrl: `${BASE_URL}/privacy`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${BASE_URL}/privacy` }
        ]
      }
    ]
  },
  terms: {
    title: 'Terms and Conditions | Travel DuurDesh',
    description: 'Read the Terms and Conditions for Travel DuurDesh. Outlines platform usage rules, third-party affiliate relationships (Aviasales, Agoda, Airalo), and user guidelines.',
    canonicalUrl: `${BASE_URL}/terms`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${BASE_URL}/terms` }
        ]
      }
    ]
  },
  blog: {
    title: 'Travel & Food Blog | Travel DuurDesh',
    description: 'Comprehensive travel guides, authentic halal food culture, Umrah pilgrimage insights, and practical packing and budget tips by Travel DuurDesh Editorial Team.',
    canonicalUrl: `${BASE_URL}/blog`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food Blog', item: `${BASE_URL}/blog` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Travel & Food Blog',
        url: `${BASE_URL}/blog`,
        description: 'Comprehensive travel guides, halal dining discoveries, pilgrimage advice, and practical travel tips.'
      }
    ]
  },
  'blog-makkah': {
    title: 'Makkah Travel Guide for First-Time Visitors | Travel DuurDesh',
    description: 'Complete, respectful first-timer guide to visiting Makkah: Haram navigation, airport transit from Jeddah, hotel selection, halal dining, packing, and FAQs.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/makkah-travel-guide-first-time-visitors`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Makkah Travel Guide for First-Time Visitors',
            item: `${BASE_URL}/blog/travel-guides/makkah-travel-guide-first-time-visitors`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Makkah Travel Guide for First-Time Visitors',
        description: 'Complete, respectful first-timer guide to visiting Makkah: Haram navigation, airport transit from Jeddah, hotel selection, halal dining, packing, and FAQs.',
        image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-09-13',
        dateModified: '2026-09-13',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/makkah-travel-guide-first-time-visitors`
        }
      }
    ]
  },
  'blog-umrah-first-time': {
    title: 'First-Time Umrah Travel Guide | Travel DuurDesh',
    description: 'Planning your first Umrah? Explore practical travel preparation tips, packing advice, transportation considerations, accommodation planning, and useful guidance for your journey.',
    canonicalUrl: `${BASE_URL}/blog/umrah-travel/first-time-umrah-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: 'Umrah Travel', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'First-Time Umrah Travel Guide',
            item: `${BASE_URL}/blog/umrah-travel/first-time-umrah-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'First-Time Umrah Travel Guide: What Every Traveler Should Know',
        description: 'Planning your first Umrah? Explore practical travel preparation tips, packing advice, transportation considerations, accommodation planning, and useful guidance for your journey.',
        image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-09-13',
        dateModified: '2026-09-13',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/umrah-travel/first-time-umrah-travel-guide`
        }
      }
    ]
  },
  'blog-what-to-pack-for-umrah': {
    title: 'What to Pack for Umrah: Complete Packing Checklist | Travel DuurDesh',
    description: 'Planning your Umrah trip? Use this practical packing checklist covering documents, clothing, personal items, electronics, travel essentials, and useful preparation tips.',
    canonicalUrl: `${BASE_URL}/blog/umrah-travel/what-to-pack-for-umrah`,
    ogType: 'article',
    ogImage: umrahPackingChecklistImg,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: 'Umrah Travel', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'What to Pack for Umrah',
            item: `${BASE_URL}/blog/umrah-travel/what-to-pack-for-umrah`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'What to Pack for Umrah: A Practical Packing Checklist',
        description: 'Planning your Umrah trip? Use this practical packing checklist covering documents, clothing, personal items, electronics, travel essentials, and useful preparation tips.',
        image: umrahPackingChecklistImg,
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-09-13',
        dateModified: '2026-09-13',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/umrah-travel/what-to-pack-for-umrah`
        }
      }
    ]
  },
  'blog-madinah': {
    title: 'Madinah Travel Guide for First-Time Visitors | Travel DuurDesh',
    description: 'Planning a visit to Madinah? Explore practical travel planning tips, transportation, accommodation considerations, food, local etiquette, and useful advice for first-time visitors.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/madinah-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Madinah Travel Guide for First-Time Visitors',
            item: `${BASE_URL}/blog/travel-guides/madinah-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Madinah Travel Guide for First-Time Visitors',
        description: 'Planning a visit to Madinah? Explore practical travel planning tips, transportation, accommodation considerations, food, local etiquette, and useful advice for first-time visitors.',
        image: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-09-28',
        dateModified: '2026-09-28',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/madinah-travel-guide`
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What should first-time visitors know about Madinah?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Madinah is known for its calm, welcoming atmosphere centered around Al-Masjid an-Nabawi (the Prophet\'s Mosque). First-time visitors should understand that daily life revolves around the five congregational prayer times, the central Markaziyah district is easily walked on foot, and permits for visiting the Rawdah ash-Sharifah should be booked via the official Nusuk platform.'
            }
          },
          {
            '@type': 'Question',
            name: 'How can travelers get from Makkah to Madinah?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Travelers commonly travel between Makkah and Madinah using the high-speed Haramain rail network, scheduled intercity bus coaches, private taxis, or authorized group transfers. Checking current departure timetables and booking tickets in advance is recommended.'
            }
          },
          {
            '@type': 'Question',
            name: 'What should I consider when choosing a hotel in Madinah?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Prioritize proximity to Al-Masjid an-Nabawi within the Central Area (Markaziyah), considering whether the property is closer to men\'s or women\'s entrance gates, elevator capacity during rush hours, walking distance, accessibility features, and room layouts for families.'
            }
          },
          {
            '@type': 'Question',
            name: 'What should I pack for a trip to Madinah?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Pack modest, breathable everyday clothing, well-cushioned walking footwear or slip-on sandals for marble courtyards, lightweight layers for air-conditioned spaces and cool winter mornings, travel documents, Type G plug adapters, a portable power bank, personal medications, and a lightweight shoe bag.'
            }
          },
          {
            '@type': 'Question',
            name: 'What are some practical etiquette tips for visitors?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Dress modestly, maintain a tranquil demeanor, follow courtyard signage and directions from security staff, avoid blocking walkways during prayers, respect fellow worshippers, and exercise mindful discretion when taking photographs.'
            }
          }
        ]
      }
    ]
  },
  'blog-alula': {
    title: 'AlUla Travel Guide: What Travelers Should Know | Travel DuurDesh',
    description: 'Plan your AlUla trip with this practical travel guide covering ancient heritage, dramatic desert landscapes, trip planning, local culture, and responsible travel in Saudi Arabia.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/alula-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'AlUla Travel Guide: What Travelers Should Know',
            item: `${BASE_URL}/blog/travel-guides/alula-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'AlUla Travel Guide: What Travelers Should Know',
        description: 'Plan your AlUla trip with this practical travel guide covering ancient heritage, dramatic desert landscapes, trip planning, local culture, and responsible travel in Saudi Arabia.',
        image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-10-14',
        dateModified: '2026-10-14',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/alula-travel-guide`
        }
      }
    ]
  },
  'blog-dubai': {
    title: 'Dubai Travel Guide: Best Places to Visit and How to Plan Your Trip | Travel DuurDesh',
    description: 'Plan your Dubai trip with this practical travel guide covering famous attractions, historic neighborhoods, local culture, transportation, budgeting, and itinerary tips.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/dubai-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Dubai Travel Guide: Best Places to Visit and How to Plan Your Trip',
            item: `${BASE_URL}/blog/travel-guides/dubai-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Dubai Travel Guide: Best Places to Visit and How to Plan Your Trip',
        description: 'Plan your Dubai trip with this practical travel guide covering famous attractions, historic neighborhoods, local culture, transportation, budgeting, and itinerary tips.',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-10-14',
        dateModified: '2026-10-14',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/dubai-travel-guide`
        }
      }
    ]
  },
  'blog-kuala-lumpur': {
    title: 'Kuala Lumpur Travel Guide: Best Places to Visit and How to Plan Your Trip | Travel DuurDesh',
    description: 'Plan your Kuala Lumpur trip with this practical travel guide covering famous landmarks, cultural neighborhoods, Malaysian food, transportation, budgeting, and itinerary tips.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/kuala-lumpur-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Kuala Lumpur Travel Guide: Best Places to Visit and How to Plan Your Trip',
            item: `${BASE_URL}/blog/travel-guides/kuala-lumpur-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Kuala Lumpur Travel Guide: Best Places to Visit and How to Plan Your Trip',
        description: 'Plan your Kuala Lumpur trip with this practical travel guide covering famous landmarks, cultural neighborhoods, Malaysian food, transportation, budgeting, and itinerary tips.',
        image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-10-14',
        dateModified: '2026-10-14',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/kuala-lumpur-travel-guide`
        }
      }
    ]
  },
  'blog-london': {
    title: 'London Travel Guide: Best Places to Visit and How to Plan Your Trip | Travel DuurDesh',
    description: 'Plan your London trip with this practical travel guide covering iconic landmarks, museums, neighborhoods, public transportation, food, budgeting, and itinerary tips.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/london-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'London Travel Guide: Best Places to Visit and How to Plan Your Trip',
            item: `${BASE_URL}/blog/travel-guides/london-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'London Travel Guide: Best Places to Visit and How to Plan Your Trip',
        description: 'Plan your London trip with this practical travel guide covering iconic landmarks, museums, neighborhoods, public transportation, food, budgeting, and itinerary tips.',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-10-15',
        dateModified: '2026-10-15',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/london-travel-guide`
        }
      }
    ]
  },
  'blog-istanbul': {
    title: 'Istanbul Travel Guide: Best Places to Visit, Things to Do, and Travel Tips | Travel DuurDesh',
    description: 'Plan your trip to Istanbul with this comprehensive travel guide covering historic landmarks, Bosphorus ferries, neighborhoods, halal food, and travel tips.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/istanbul-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Istanbul Travel Guide: Best Places to Visit, Things to Do, and Travel Tips',
            item: `${BASE_URL}/blog/travel-guides/istanbul-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Istanbul Travel Guide: Best Places to Visit, Things to Do, and Travel Tips',
        description: 'Plan your trip to Istanbul with this comprehensive travel guide covering historic landmarks, Bosphorus ferries, neighborhoods, halal food, and travel tips.',
        image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-10-15',
        dateModified: '2026-10-15',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/istanbul-travel-guide`
        }
      }
    ]
  },
  'blog-singapore': {
    title: 'Singapore Travel Guide: Best Places to Visit, Things to Do, and Travel Tips | Travel DuurDesh',
    description: 'Plan your Singapore trip with this practical travel guide covering iconic landmarks, Gardens by the Bay, cultural neighborhoods, halal dining, MRT transit, and itinerary tips.',
    canonicalUrl: `${BASE_URL}/blog/travel-guides/singapore-travel-guide`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food', item: `${BASE_URL}/food-and-travel` },
          { '@type': 'ListItem', position: 3, name: 'Travel Guides', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Singapore Travel Guide: Best Places to Visit, Things to Do, and Travel Tips',
            item: `${BASE_URL}/blog/travel-guides/singapore-travel-guide`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Singapore Travel Guide: Best Places to Visit, Things to Do, and Travel Tips',
        description: 'Plan your Singapore trip with this practical travel guide covering iconic landmarks, Gardens by the Bay, cultural neighborhoods, halal dining, MRT transit, and itinerary tips.',
        image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-10-18',
        dateModified: '2026-10-18',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-guides/singapore-travel-guide`
        }
      }
    ]
  },
  'blog-cooking-while-traveling': {
    title: 'Cooking While Traveling: Easy Airbnb Meals | Travel DuurDesh',
    description: 'Learn how to enjoy cooking while traveling in an Airbnb or vacation rental with kitchen checks, easy meal ideas, halal tips, and recipes from Noakhali Kitchen.',
    canonicalUrl: `${BASE_URL}/blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental`,
    ogType: 'article',
    ogImage: `${BASE_URL}/assets/aistudio/image_2c69f66a.png`,
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: 'Travel Tips', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Cooking While Traveling: How to Make Easy Meals in an Airbnb or Vacation Rental',
            item: `${BASE_URL}/blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: 'Cooking While Traveling: How to Make Easy Meals in an Airbnb or Vacation Rental',
        description: 'Learn how to enjoy cooking while traveling in an Airbnb or vacation rental with kitchen checks, easy meal ideas, halal tips, and recipes from Noakhali Kitchen.',
        image: `${BASE_URL}/assets/aistudio/image_2c69f66a.png`,
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-11-30',
        dateModified: '2026-11-30',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental`
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Can I cook in an Airbnb?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'In many Airbnb listings and vacation apartments, guests can prepare meals when a kitchen or kitchenette is included and permitted under the property’s house rules. Permission to cook depends on the individual property and its published Amenities and House Rules.'
            }
          },
          {
            '@type': 'Question',
            name: 'Does every Airbnb have a kitchen?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Not every Airbnb or vacation rental includes a kitchen. Entire apartments commonly include full kitchens, whereas private rooms or studio stays may offer no cooking facilities or only a mini-fridge and kettle.'
            }
          },
          {
            '@type': 'Question',
            name: 'What should I check before booking an apartment?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Check whether the kitchen is private or shared, confirm refrigerator, freezer, and stove or cooktop availability, verify pots, pans, plates, and utensils, inspect House Rules for cooking restrictions, and message the host if anything is unclear.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is cooking while traveling cheaper than eating out?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sometimes, though it is not guaranteed. Savings depend on accommodation pricing, local grocery costs, trip length, and dining habits.'
            }
          },
          {
            '@type': 'Question',
            name: 'How can Muslim travelers find halal ingredients?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Muslim travelers can read ingredient labels carefully, look for recognized halal-certified supermarket products where available, ask local stores about meat sourcing, and rely on verifiable whole foods like eggs, fish, lentils, rice, vegetables, and fruit.'
            }
          },
          {
            '@type': 'Question',
            name: 'Where can I find Bengali recipes while traveling?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Travelers can visit Noakhali Kitchen (https://www.noakhalikitchen.com/), a separate recipe website featuring Bengali cooking and traditional home-style recipe inspiration.'
            }
          },
          {
            '@type': 'Question',
            name: 'What are some easy meals to prepare in a vacation rental?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Easy vacation rental meals include eggs with toast, rice with vegetables and simple protein, vegetable pasta, chicken or vegetable wraps, simple lentil or vegetable soups, quick one-pot meals, and a homemade family dinner.'
            }
          }
        ]
      }
    ]
  },
  'blog-halal-food-while-traveling': {
    title: 'Halal Food While Traveling: Global Guide | Travel DuurDesh',
    description: 'Find halal food while traveling abroad with restaurant questions, halal certification tips, grocery shopping advice, Airbnb meal ideas, and home-style recipes.',
    canonicalUrl: `${BASE_URL}/blog/travel-tips/halal-food-while-traveling`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel & Food Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: 'Travel Tips', item: `${BASE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Halal Food While Traveling: How to Find Halal Meals Around the World',
            item: `${BASE_URL}/blog/travel-tips/halal-food-while-traveling`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: 'Halal Food While Traveling: How to Find Halal Meals Around the World',
        description: 'Find halal food while traveling abroad with restaurant questions, halal certification tips, grocery shopping advice, Airbnb meal ideas, and home-style recipes.',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85',
        author: {
          '@type': 'Organization',
          name: 'Travel DuurDesh Editorial Team',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'Travel DuurDesh',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`
          }
        },
        datePublished: '2026-11-30',
        dateModified: '2026-11-30',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/blog/travel-tips/halal-food-while-traveling`
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How can I find halal food in another country?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Check official halal certification portals where available, map out halal grocers and neighborhood restaurants before departure, contact venues directly to verify suppliers, and ask local Muslim communities or hotels for guidance.'
            }
          },
          {
            '@type': 'Question',
            name: 'How do I check whether a restaurant is halal-certified?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Look for a current certificate issued by a recognizable halal certification authority, confirm the issuing organization and scope, and ask staff directly whether the entire kitchen is certified.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is vegetarian food always halal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Vegetarian dishes may still be cooked with alcohol, animal-derived cheese enzymes, gelatin, lard, meat stocks, or shared fryers and grills, so ingredients and preparation should always be checked.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can Muslim travelers cook halal meals in Airbnb apartments?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, when the rental includes a usable kitchen and permits cooking under its house rules. Confirm kitchen equipment ahead of booking, shop for verified ingredients, and clean shared utensils thoroughly.'
            }
          },
          {
            '@type': 'Question',
            name: 'What halal snacks can I take when traveling?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Dates, nuts, dried fruit, plain oat bars, and sealed packaged snacks with verified ingredient labels travel well, provided they comply with airline carry-on rules and destination customs laws.'
            }
          },
          {
            '@type': 'Question',
            name: 'How can I find Bengali recipes while abroad?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Travelers can visit Noakhali Kitchen (https://www.noakhalikitchen.com/), an independent recipe website featuring Bengali recipes and home-style cooking inspiration.'
            }
          },
          {
            '@type': 'Question',
            name: 'What should I do if I cannot find a halal restaurant nearby?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Shop at local supermarkets for fresh fruit, vegetables, eggs, bread, rice, lentils, and verified packaged items, or cook simple meals in self-catering accommodation.'
            }
          }
        ]
      }
    ]
  },
  '404': {
    title: 'Page Not Found (404) | Travel DuurDesh',
    description: 'The requested page could not be found on Travel DuurDesh. Return to our homepage or explore our destination guides, flights, hotels, and Umrah resources.',
    canonicalUrl: `${BASE_URL}/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  }
};

// Destination Sub-guide SEO metadata
export const DESTINATION_SEO: Record<string, RouteSEOConfig> = {
  makkah: {
    title: 'Makkah Travel Guide: Sacred Umrah & City Guide | Travel DuurDesh',
    description: 'In-depth guide to Makkah al-Mukarramah: Masjid al-Haram, Holy Kaaba, Clock Tower hotels, Zamzam wells, Tawaf etiquette, budget dining, and Jabal al-Nour excursions.',
    canonicalUrl: `${BASE_URL}/destinations/makkah`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Makkah', item: `${BASE_URL}/destinations/makkah` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'Makkah',
        description: 'The holiest city in Islam, centered around the revered Holy Kaaba and Masjid al-Haram.',
        touristType: ['Pilgrimage', 'Religious', 'Cultural'],
        geo: { '@type': 'GeoCoordinates', latitude: 21.3891, longitude: 39.8579 }
      }
    ]
  },
  madinah: {
    title: 'Madinah Travel Guide: Al-Masjid an-Nabawi & Ziyarat | Travel DuurDesh',
    description: 'Comprehensive guide to visiting Madinah: Al-Masjid an-Nabawi, Rawdah ash-Sharifah Nusuk permits, Masjid Quba, Mount Uhud, and Ajwa date markets.',
    canonicalUrl: `${BASE_URL}/destinations/madinah`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Madinah', item: `${BASE_URL}/destinations/madinah` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'Madinah',
        description: 'The city of peace and serenity, home to Al-Masjid an-Nabawi and the Prophet’s tomb.',
        touristType: ['Pilgrimage', 'Religious', 'Cultural'],
        geo: { '@type': 'GeoCoordinates', latitude: 24.5247, longitude: 39.5692 }
      }
    ]
  },
  alula: {
    title: 'AlUla Travel Guide: Hegra UNESCO Tombs & Living Museum | Travel DuurDesh',
    description: 'Explore AlUla, Saudi Arabia’s ancient archaeological marvel. Guide to Hegra Nabataean tombs, mirrored Maraya concert hall, Elephant Rock, and oasis trails.',
    canonicalUrl: `${BASE_URL}/destinations/alula`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'AlUla', item: `${BASE_URL}/destinations/alula` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'AlUla',
        description: 'Archaeological wonder of Arabia featuring UNESCO World Heritage site Hegra.',
        touristType: ['Archaeological', 'Heritage', 'Desert Adventure'],
        geo: { '@type': 'GeoCoordinates', latitude: 26.6167, longitude: 37.9167 }
      }
    ]
  },
  dubai: {
    title: 'Dubai City Travel Guide: Burj Khalifa, Souks & Halal Dining | Travel DuurDesh',
    description: 'Comprehensive Dubai visitor guide: Burj Khalifa, Palm Jumeirah, Dubai Mall, traditional gold & spice souks, desert safaris, and halal dining spots.',
    canonicalUrl: `${BASE_URL}/destinations/dubai`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Dubai', item: `${BASE_URL}/destinations/dubai` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'Dubai',
        description: 'Modern metropolis of UAE celebrated for architectural marvels, luxury shopping, and family entertainment.',
        touristType: ['City Break', 'Luxury', 'Shopping', 'Family'],
        geo: { '@type': 'GeoCoordinates', latitude: 25.2048, longitude: 55.2708 }
      }
    ]
  },
  istanbul: {
    title: 'Istanbul City Guide: Hagia Sophia, Grand Bazaar & Bosphorus | Travel DuurDesh',
    description: 'Discover Istanbul where East meets West: Hagia Sophia, Blue Mosque, Topkapi Palace, Grand Bazaar, Bosphorus ferry cruises, and authentic Turkish cuisine.',
    canonicalUrl: `${BASE_URL}/destinations/istanbul`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Istanbul', item: `${BASE_URL}/destinations/istanbul` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'Istanbul',
        description: 'Historic transcontinental city spanning Europe and Asia with millennia of rich heritage.',
        touristType: ['Historical', 'Cultural', 'Culinary'],
        geo: { '@type': 'GeoCoordinates', latitude: 41.0082, longitude: 28.9784 }
      }
    ]
  },
  newyork: {
    title: 'New York City Travel Guide: Manhattan, Halal Food & Transit | Travel DuurDesh',
    description: 'Explore NYC like a pro: Central Park, Times Square, Brooklyn Bridge, Statue of Liberty, authentic halal street carts, subway transit, and neighborhood guides.',
    canonicalUrl: `${BASE_URL}/destinations/new-york`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'New York City', item: `${BASE_URL}/destinations/new-york` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'New York City',
        description: 'The premier global cultural and financial capital of the United States.',
        touristType: ['Urban Culture', 'Sightseeing', 'Arts & Dining'],
        geo: { '@type': 'GeoCoordinates', latitude: 40.7128, longitude: -74.006 }
      }
    ]
  },
  london: {
    title: 'London City Travel Guide: Iconic Sights, Halal Dining & Museums | Travel DuurDesh',
    description: 'Complete London city guide: Big Ben, Tower of London, free national museums, West End theatre, Halal dining across central London, and Tube navigation.',
    canonicalUrl: `${BASE_URL}/destinations/london`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'London', item: `${BASE_URL}/destinations/london` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'London',
        description: 'Historic British capital famed for its royal landmarks, world-class museums, and diverse culinary scene.',
        touristType: ['Historical', 'Cultural', 'City Break'],
        geo: { '@type': 'GeoCoordinates', latitude: 51.5074, longitude: -0.1278 }
      }
    ]
  },
  kualalumpur: {
    title: 'Kuala Lumpur Travel Guide: Petronas Towers & Halal Street Food | Travel DuurDesh',
    description: 'Discover Kuala Lumpur, Malaysia: Petronas Twin Towers, Batu Caves, Jalan Alor night markets, Bukit Bintang shopping, and premier Islamic tourism experiences.',
    canonicalUrl: `${BASE_URL}/destinations/kuala-lumpur`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Kuala Lumpur', item: `${BASE_URL}/destinations/kuala-lumpur` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'Kuala Lumpur',
        description: 'Dynamic Southeast Asian hub combining futuristic skyscrapers with lush heritage and world-leading halal tourism.',
        touristType: ['City Break', 'Culinary', 'Halal Tourism'],
        geo: { '@type': 'GeoCoordinates', latitude: 3.139, longitude: 101.6869 }
      }
    ]
  },
  dhaka: {
    title: 'Dhaka City Travel Guide: Lalbagh Fort, Heritage & Street Food | Travel DuurDesh',
    description: 'Explore Dhaka, Bangladesh: Mughal architecture at Lalbagh Fort, Ahsan Manzil Pink Palace, Old Dhaka heritage biryani, rickshaw art, and Buriganga river views.',
    canonicalUrl: `${BASE_URL}/destinations/dhaka`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Dhaka', item: `${BASE_URL}/destinations/dhaka` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: 'Dhaka',
        description: 'Vibrant capital of Bangladesh celebrated for Mughal heritage, river commerce, and century-old cuisine.',
        touristType: ['Cultural', 'Heritage', 'Culinary'],
        geo: { '@type': 'GeoCoordinates', latitude: 23.8103, longitude: 90.4125 }
      }
    ]
  },
  bangladesh: {
    title: 'Bangladesh Country Travel Guide: Cox’s Bazar, Sundarbans & Sylhet | Travel DuurDesh',
    description: 'Comprehensive travel guide to Bangladesh: Cox’s Bazar 120km sea beach, Sundarbans mangrove tiger reserve, Sylhet rolling tea gardens, and river cruises.',
    canonicalUrl: `${BASE_URL}/destinations/bangladesh`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Bangladesh', item: `${BASE_URL}/destinations/bangladesh` }
        ]
      }
    ]
  },
  malaysia: {
    title: 'Malaysia Country Travel Guide: KL, Penang, Langkawi & Borneo | Travel DuurDesh',
    description: 'Explore Malaysia: Kuala Lumpur skyline, Penang UNESCO culinary capital, Langkawi tropical beaches, Cameron Highlands tea estates, and Borneo rainforests.',
    canonicalUrl: `${BASE_URL}/destinations/malaysia`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Malaysia', item: `${BASE_URL}/destinations/malaysia` }
        ]
      }
    ]
  },
  turkey: {
    title: 'Turkey Travel Guide: Istanbul, Cappadocia, Antalya & Ephesus | Travel DuurDesh',
    description: 'Complete guide to Turkey: historic Istanbul, Cappadocia fairy chimney hot air balloons, turquoise coast Antalya, ancient Roman Ephesus, and Turkish culinary delights.',
    canonicalUrl: `${BASE_URL}/destinations/turkey`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'Turkey', item: `${BASE_URL}/destinations/turkey` }
        ]
      }
    ]
  },
  usa: {
    title: 'USA Country Travel Guide: Cities, National Parks & Coast-to-Coast | Travel DuurDesh',
    description: 'Traveler handbook for the United States: iconic cities from NYC to San Francisco, Grand Canyon and Yellowstone national parks, road trip routes, and travel tips.',
    canonicalUrl: `${BASE_URL}/destinations/usa`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'USA', item: `${BASE_URL}/destinations/usa` }
        ]
      }
    ]
  },
  uk: {
    title: 'United Kingdom Travel Guide: London, Edinburgh, Cotswolds & Beyond | Travel DuurDesh',
    description: 'Complete UK travel guide: historic London landmarks, Edinburgh castle & Scottish Highlands, pastoral Cotswolds villages, rail transit, and cultural tips.',
    canonicalUrl: `${BASE_URL}/destinations/uk`,
    ogType: 'article',
    ogImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${BASE_URL}/destinations` },
          { '@type': 'ListItem', position: 3, name: 'United Kingdom', item: `${BASE_URL}/destinations/uk` }
        ]
      }
    ]
  }
};

/**
 * Applies SEO metadata to the DOM dynamically
 */
export function applySEO(config: RouteSEOConfig) {
  if (typeof document === 'undefined') return;

  // 1. Page Title
  document.title = config.title;

  // 2. Meta Description
  let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.name = 'description';
    document.head.appendChild(metaDesc);
  }
  metaDesc.content = config.description;

  // 3. Canonical Link Tag
  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = config.canonicalUrl;

  // 4. Open Graph Tags
  const setMeta = (property: string, content: string, isName = false) => {
    const attr = isName ? 'name' : 'property';
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${property}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, property);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('og:title', config.title);
  setMeta('og:description', config.description);
  setMeta('og:url', config.canonicalUrl);
  setMeta('og:type', config.ogType || 'website');
  setMeta('og:site_name', 'Travel DuurDesh');
  setMeta('og:image', config.ogImage || DEFAULT_OG_IMAGE);

  // 5. Twitter Card Tags
  setMeta('twitter:card', 'summary_large_image', true);
  setMeta('twitter:title', config.title, true);
  setMeta('twitter:description', config.description, true);
  setMeta('twitter:image', config.ogImage || DEFAULT_OG_IMAGE, true);

  // 6. Structured Data / JSON-LD
  let scriptEl = document.querySelector<HTMLScriptElement>('#schema-structured-data');
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'schema-structured-data';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  if (config.jsonLd && config.jsonLd.length > 0) {
    scriptEl.textContent = JSON.stringify(
      config.jsonLd.length === 1 ? config.jsonLd[0] : { '@context': 'https://schema.org', '@graph': config.jsonLd }
    );
  } else {
    scriptEl.textContent = JSON.stringify(ORGANIZATION_SCHEMA);
  }
}
