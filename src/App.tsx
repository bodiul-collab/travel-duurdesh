import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BookingSearchWidget } from './components/BookingSearchWidget';
import { TravelCategories } from './components/TravelCategories';
import { PopularDestinations } from './components/PopularDestinations';
import { UmrahPilgrimsSection } from './components/UmrahPilgrimsSection';
import { FoodAndTravelSection } from './components/FoodAndTravelSection';
import { TravelToolsSection } from './components/TravelToolsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CallToActionSection } from './components/CallToActionSection';
import { FeaturedDeals } from './components/FeaturedDeals';
import { TrustBenefits } from './components/TrustBenefits';
import { ExperiencesSection } from './components/ExperiencesSection';
import { TravelInspiration } from './components/TravelInspiration';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsletterCTA } from './components/NewsletterCTA';
import { Footer } from './components/Footer';
import { FlightsPage } from './components/FlightsPage';
import { FlightsSection } from './components/FlightsSection';
import { HotelsPage } from './components/HotelsPage';
import { UmrahGuidePage } from './components/UmrahGuidePage';
import { FoodAndTravelPage } from './components/FoodAndTravelPage';
import { TravelToolsPage } from './components/TravelToolsPage';
import { DestinationsPage } from './components/DestinationsPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { TermsPage } from './components/TermsPage';
import { BlogHomePage } from './components/BlogHomePage';
import { BlogPostDetailPage } from './components/BlogPostDetailPage';
import { UmrahFirstTimeArticlePage } from './components/UmrahFirstTimeArticlePage';
import { UmrahPackingChecklistArticlePage } from './components/UmrahPackingChecklistArticlePage';
import { MadinahTravelGuideArticlePage } from './components/MadinahTravelGuideArticlePage';
import { AlUlaTravelGuideArticlePage } from './components/AlUlaTravelGuideArticlePage';
import { DubaiTravelGuideArticlePage } from './components/DubaiTravelGuideArticlePage';
import { KualaLumpurTravelGuideArticlePage } from './components/KualaLumpurTravelGuideArticlePage';
import { LondonTravelGuideArticlePage } from './components/LondonTravelGuideArticlePage';
import { IstanbulTravelGuideArticlePage } from './components/IstanbulTravelGuideArticlePage';
import { SingaporeTravelGuideArticlePage } from './components/SingaporeTravelGuideArticlePage';
import { CookingWhileTravelingArticlePage } from './components/CookingWhileTravelingArticlePage';
import { HalalFoodWhileTravelingArticlePage } from './components/HalalFoodWhileTravelingArticlePage';
import { ALULA_ARTICLE, BLOG_POSTS, COOKING_WHILE_TRAVELING_ARTICLE, DUBAI_ARTICLE, HALAL_FOOD_TRAVEL_ARTICLE, ISTANBUL_ARTICLE, KUALA_LUMPUR_ARTICLE, LONDON_ARTICLE, MADINAH_ARTICLE, MAKKAH_ARTICLE, SINGAPORE_ARTICLE, UMRAH_FIRST_TIME_ARTICLE, UMRAH_PACKING_ARTICLE } from './data/blogData';
import { applySEO, SEO_PAGES } from './utils/seo';
import { AffiliateRedirectModal } from './components/AffiliateRedirectModal';
import { QuickViewModal } from './components/QuickViewModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { AGODA_PARTNER_URL, buildAgodaSearchUrl } from './data/affiliateConfig';
import { ArticleModal } from './components/ArticleModal';
import { SearchResultsModal } from './components/SearchResultsModal';
import { LanguageModal } from './components/LanguageModal';
import { buildAviasalesRouteUrl, buildAviasalesMultiCityUrl } from './utils/aviasales';
import { initGoogleTranslate, applyGoogleLanguageChange } from './utils/googleTranslate';
import {
  getInitialCurrency,
  saveManualCurrency,
  clearManualCurrency,
  detectBrowserCurrency,
  getStoredManualCurrency
} from './utils/currencyDetector';

import {
  POPULAR_DESTINATIONS,
  FEATURED_DEALS,
  TRAVEL_CATEGORIES,
  TRAVEL_EXPERIENCES,
  TRAVEL_ARTICLES,
  TESTIMONIALS,
  CURRENCIES
} from './data/travelData';
import { TOP_20_LANGUAGES } from './data/languages';
import {
  Destination,
  TravelDeal,
  TravelExperience,
  TravelArticle,
  TravelCategory,
  SearchFilterState,
  LanguageConfig
} from './types';

export default function App() {
  // Global State: Auto-detect default currency from browser locale settings with manual backup
  const [currencyState, setCurrencyState] = useState(() => {
    const supported = Object.keys(CURRENCIES);
    return getInitialCurrency(supported, 'USD');
  });

  const selectedCurrency = currencyState.currency;
  const isCurrencyAutoDetected = currencyState.isAutoDetected;

  // Manual currency change handler: updates state and preserves manual selection in localStorage
  const handleSelectCurrency = (code: string) => {
    saveManualCurrency(code);
    setCurrencyState({
      currency: code,
      isAutoDetected: false,
      source: 'manual'
    });
  };

  // Re-run auto-detection and clear manual override
  const handleResetCurrencyToAuto = () => {
    clearManualCurrency();
    const supported = Object.keys(CURRENCIES);
    const detected = detectBrowserCurrency(supported, 'USD');
    setCurrencyState({
      currency: detected.currency,
      isAutoDetected: true,
      source: detected.source,
      detectedLocale: detected.detectedLocale
    });
  };

  const [selectedLanguageCode, setSelectedLanguageCode] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('travel_duurdesh_lang') || 'en';
    }
    return 'en';
  });
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['dest-paris', 'dest-bali']);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Initialize automated background translation engine and browser locale listeners on mount
  useEffect(() => {
    initGoogleTranslate();
    const savedLang = localStorage.getItem('travel_duurdesh_lang');
    if (savedLang && savedLang !== 'en') {
      applyGoogleLanguageChange(savedLang);
    }

    // Dynamic browser locale listener (adjusts auto-detected currency if user has no manual override)
    const handleLanguageChange = () => {
      const manual = getStoredManualCurrency();
      if (!manual) {
        const supported = Object.keys(CURRENCIES);
        const detected = detectBrowserCurrency(supported, 'USD');
        setCurrencyState({
          currency: detected.currency,
          isAutoDetected: true,
          source: detected.source,
          detectedLocale: detected.detectedLocale
        });
      }
    };

    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, []);

  // Centralized Language Switcher (Updates React state, cookies & triggers DOM full-page translation)
  const handleSelectLanguage = (langCode: string) => {
    setSelectedLanguageCode(langCode);
    applyGoogleLanguageChange(langCode);
  };

  // Active language object
  const currentLanguage: LanguageConfig = 
    TOP_20_LANGUAGES.find((l) => l.code === selectedLanguageCode) || TOP_20_LANGUAGES[0];

  // Search filter query state
  const [searchState, setSearchState] = useState<SearchFilterState>({
    tab: 'flights',
    fromLocation: 'New York (JFK)',
    toLocation: 'Paris, France',
    checkInDate: '2026-09-15',
    checkOutDate: '2026-09-22',
    adults: 2,
    children: 0,
    rooms: 1,
    cabinClass: 'Economy'
  });

  const [activePage, setActivePage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      const rawHash = window.location.hash.replace('#', '').toLowerCase();
      const routeKey = cleanPath || rawHash;
      if (routeKey.startsWith('blog/')) {
        return routeKey;
      }
      if (routeKey === 'destinations/madinah' || routeKey === 'destinations/medina') {
        return 'blog/travel-guides/madinah-travel-guide';
      }
      if (routeKey.startsWith('destinations')) {
        return 'destinations';
      }
      if (routeKey === 'privacy' || routeKey === 'privacy-policy') {
        return 'privacy';
      }
      if (routeKey === 'about' || routeKey === 'about-us') {
        return 'about';
      }
      if (routeKey === 'contact' || routeKey === 'contact-us') {
        return 'contact';
      }
      if (routeKey === 'terms' || routeKey === 'terms-and-conditions') {
        return 'terms';
      }
      if (['home', 'flights', 'hotels', 'umrah', 'food', 'tools', 'destinations', 'contact', 'blog', 'privacy', 'about', 'terms'].includes(routeKey)) {
        return routeKey;
      }
    }
    return 'home';
  });

  // Modal active item states
  const [quickViewItem, setQuickViewItem] = useState<(Destination | TravelDeal | TravelExperience) | null>(null);
  const [quickViewType, setQuickViewType] = useState<'destination' | 'deal' | 'experience'>('destination');
  const [activeArticle, setActiveArticle] = useState<TravelArticle | null>(null);

  // Affiliate redirect modal state
  const [redirectTarget, setRedirectTarget] = useState<{
    title: string;
    partnerName: string;
    affiliateUrl: string;
    price?: string;
    image?: string;
  } | null>(null);
  const [isRedirectModalOpen, setIsRedirectModalOpen] = useState(false);

  const currencyConfig = CURRENCIES[selectedCurrency] || CURRENCIES.USD;

  // Wishlist handler
  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClearWishlist = () => {
    setWishlistIds([]);
  };

  const savedDestinations = POPULAR_DESTINATIONS.filter((d) =>
    wishlistIds.includes(d.id)
  );

  // Affiliate Trigger Handlers
  const handleTriggerAffiliate = (target: {
    title: string;
    partnerName: string;
    affiliateUrl: string;
    price?: string;
    image?: string;
  }) => {
    setRedirectTarget(target);
    setIsRedirectModalOpen(true);
  };

  const handleSearchSubmit = (newSearchState: SearchFilterState) => {
    setSearchState(newSearchState);
    if (newSearchState.tab === 'flights') {
      const isMulti = newSearchState.tripType === 'multiCity' && newSearchState.multiLegs && newSearchState.multiLegs.length > 0;
      const fromLoc = newSearchState.fromLocation || 'Houston (IAH)';
      const toLoc = newSearchState.toLocation || 'Madinah (MED)';

      const affiliateUrl = isMulti
        ? buildAviasalesMultiCityUrl(newSearchState.multiLegs!, {
            passengers: newSearchState.adults + newSearchState.children,
            cabinClass:
              newSearchState.cabinClass === 'Business'
                ? 'c'
                : newSearchState.cabinClass === 'First'
                ? 'f'
                : newSearchState.cabinClass === 'Premium Economy'
                ? 'w'
                : 'y'
          })
        : buildAviasalesRouteUrl(fromLoc, toLoc, {
            departDate: newSearchState.checkInDate,
            returnDate: newSearchState.tripType === 'oneWay' ? undefined : newSearchState.checkOutDate,
            isOneWay: newSearchState.tripType === 'oneWay',
            passengers: newSearchState.adults + newSearchState.children,
            cabinClass:
              newSearchState.cabinClass === 'Business'
                ? 'c'
                : newSearchState.cabinClass === 'First'
                ? 'f'
                : newSearchState.cabinClass === 'Premium Economy'
                ? 'w'
                : 'y'
          });

      // Directly open the official partner landing page for destination flight results
      try {
        window.open(affiliateUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback popup handled in modal
      }

      // Show transparent partner portal redirect with direct action
      handleTriggerAffiliate({
        title: isMulti
          ? `Multi-City Route (${newSearchState.multiLegs!.length} Flights)`
          : `${fromLoc} to ${toLoc}`,
        partnerName: 'Aviasales Verified Flights',
        affiliateUrl,
        price: 'Live Airfare Rates'
      });
      return;
    }

    if (newSearchState.tab === 'hotels') {
      const hotelTarget = newSearchState.toLocation?.trim() || 'Worldwide';
      const agodaSearchUrl = buildAgodaSearchUrl({
        destination: newSearchState.toLocation,
        checkIn: newSearchState.checkInDate,
        checkOut: newSearchState.checkOutDate,
        adults: newSearchState.adults,
        children: newSearchState.children,
        rooms: newSearchState.rooms
      });

      try {
        window.open(agodaSearchUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback popup handled in modal
      }

      handleTriggerAffiliate({
        title: `Hotels in ${hotelTarget}`,
        partnerName: 'Agoda Hotels',
        affiliateUrl: agodaSearchUrl,
        price: 'Live Agoda Room Rates'
      });
      return;
    }

    setIsSearchModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Apply Dynamic SEO & Structured Data per page
  useEffect(() => {
    if (activePage === 'blog') {
      applySEO(SEO_PAGES.blog);
    } else if (activePage.startsWith('blog/')) {
      if (activePage.includes('first-time-umrah-travel-guide')) {
        applySEO(SEO_PAGES['blog-umrah-first-time']);
      } else if (activePage.includes('what-to-pack-for-umrah')) {
        applySEO(SEO_PAGES['blog-what-to-pack-for-umrah']);
      } else if (activePage.includes('madinah-travel-guide')) {
        applySEO(SEO_PAGES['blog-madinah']);
      } else if (activePage.includes('alula-travel-guide')) {
        applySEO(SEO_PAGES['blog-alula']);
      } else if (activePage.includes('dubai-travel-guide')) {
        applySEO(SEO_PAGES['blog-dubai']);
      } else if (activePage.includes('kuala-lumpur-travel-guide')) {
        applySEO(SEO_PAGES['blog-kuala-lumpur']);
      } else if (activePage.includes('london-travel-guide')) {
        applySEO(SEO_PAGES['blog-london']);
      } else if (activePage.includes('istanbul-travel-guide')) {
        applySEO(SEO_PAGES['blog-istanbul']);
      } else if (activePage.includes('singapore-travel-guide')) {
        applySEO(SEO_PAGES['blog-singapore']);
      } else if (activePage.includes('cooking-while-traveling-airbnb-vacation-rental')) {
        applySEO(SEO_PAGES['blog-cooking-while-traveling']);
      } else if (activePage.includes('halal-food-while-traveling')) {
        applySEO(SEO_PAGES['blog-halal-food-while-traveling']);
      } else if (activePage.includes('makkah-travel-guide-first-time-visitors')) {
        applySEO(SEO_PAGES['blog-makkah']);
      } else {
        applySEO(SEO_PAGES.blog);
      }
    } else if (activePage !== 'destinations') {
      const config = SEO_PAGES[activePage] || SEO_PAGES.home;
      applySEO(config);
    }
  }, [activePage]);

  // Sync URL pathname and hash changes with active page state
  useEffect(() => {
    const handleRouteSync = () => {
      // 1. Check clean pathname first (e.g. /flights, /hotels, /umrah, /blog, /blog/travel-guides/makkah...)
      const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      // 2. Check hash (e.g. #flights, #blog)
      const rawHash = window.location.hash.replace('#', '').toLowerCase();

      const routeKey = rawPath || rawHash;

      if (routeKey.startsWith('blog/')) {
        setActivePage(routeKey);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey === 'blog') {
        setActivePage('blog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey === 'destinations/madinah' || routeKey === 'destinations/medina') {
        setActivePage('blog/travel-guides/madinah-travel-guide');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey.startsWith('destinations')) {
        setActivePage('destinations');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey === 'privacy' || routeKey === 'privacy-policy') {
        setActivePage('privacy');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey === 'about' || routeKey === 'about-us') {
        setActivePage('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey === 'contact' || routeKey === 'contact-us') {
        setActivePage('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (routeKey === 'terms' || routeKey === 'terms-and-conditions') {
        setActivePage('terms');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (['home', 'flights', 'hotels', 'umrah', 'food', 'tools'].includes(routeKey)) {
        setActivePage(routeKey);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleRouteSync(); // Handle initial route on load
    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  // Central navigation handler for clean routing and SEO canonical compliance
  const handleNavigate = (pageId: string) => {
    const validPages = [
      'flights',
      'hotels',
      'umrah',
      'food',
      'tools',
      'destinations',
      'blog',
      'about',
      'contact',
      'terms',
      'privacy',
      'home'
    ];

    if (pageId.startsWith('blog/')) {
      setActivePage(pageId);
      window.location.hash = `#${pageId}`;
      try {
        if (window.location.pathname !== `/${pageId}`) {
          window.history.pushState(null, '', `/${pageId}`);
        }
      } catch (e) {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (pageId.startsWith('destinations')) {
      setActivePage('destinations');
      window.location.hash = `#${pageId}`;
      try {
        if (window.location.pathname !== `/${pageId}`) {
          window.history.pushState(null, '', `/${pageId}`);
        }
      } catch (e) {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (validPages.includes(pageId)) {
      setActivePage(pageId);
      window.location.hash = `#${pageId}`;
      try {
        const newPath = pageId === 'home' ? '/' : `/${pageId}`;
        if (window.location.pathname !== newPath) {
          window.history.pushState(null, '', newPath);
        }
      } catch (e) {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = `#${pageId}`;
      setActivePage('home');
      setTimeout(() => {
        scrollToSection(pageId);
      }, 50);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#101C36] selection:bg-[#0969E8] selection:text-white">
      {/* 1. Header Navigation */}
      <Header
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        selectedCurrency={selectedCurrency}
        onSelectCurrency={handleSelectCurrency}
        currencies={CURRENCIES}
        selectedLanguage={currentLanguage}
        onSelectLanguage={handleSelectLanguage}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onBookNowClick={() => {
          handleNavigate('flights');
        }}
        isCurrencyAutoDetected={isCurrencyAutoDetected}
        onResetCurrencyToAuto={handleResetCurrencyToAuto}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="flex-grow">
        {activePage === 'flights' ? (
          <FlightsPage
            currency={currencyConfig}
            onNavigate={handleNavigate}
            onBookAffiliate={handleTriggerAffiliate}
          />
        ) : activePage === 'hotels' ? (
          <HotelsPage
            currency={currencyConfig}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'umrah' ? (
          <UmrahGuidePage
            currency={currencyConfig}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'food' ? (
          <FoodAndTravelPage
            currency={currencyConfig}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'tools' ? (
          <TravelToolsPage
            currency={currencyConfig}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'destinations' ? (
          <DestinationsPage
            currency={currencyConfig}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'about' ? (
          <AboutPage
            onNavigate={handleNavigate}
          />
        ) : activePage === 'contact' ? (
          <ContactPage
            onNavigate={handleNavigate}
          />
        ) : activePage === 'terms' ? (
          <TermsPage
            onNavigate={handleNavigate}
          />
        ) : activePage === 'privacy' ? (
          <PrivacyPolicyPage
            onNavigate={handleNavigate}
          />
        ) : activePage === 'blog' ? (
          <BlogHomePage
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('what-to-pack-for-umrah') ? (
          <UmrahPackingChecklistArticlePage
            post={UMRAH_PACKING_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('first-time-umrah-travel-guide') ? (
          <UmrahFirstTimeArticlePage
            post={UMRAH_FIRST_TIME_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('madinah-travel-guide') ? (
          <MadinahTravelGuideArticlePage
            post={MADINAH_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('alula-travel-guide') ? (
          <AlUlaTravelGuideArticlePage
            post={ALULA_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('dubai-travel-guide') ? (
          <DubaiTravelGuideArticlePage
            post={DUBAI_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('kuala-lumpur-travel-guide') ? (
          <KualaLumpurTravelGuideArticlePage
            post={KUALA_LUMPUR_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('london-travel-guide') ? (
          <LondonTravelGuideArticlePage
            post={LONDON_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('istanbul-travel-guide') ? (
          <IstanbulTravelGuideArticlePage
            post={ISTANBUL_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('singapore-travel-guide') ? (
          <SingaporeTravelGuideArticlePage
            post={SINGAPORE_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('cooking-while-traveling-airbnb-vacation-rental') ? (
          <CookingWhileTravelingArticlePage
            post={COOKING_WHILE_TRAVELING_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.includes('halal-food-while-traveling') ? (
          <HalalFoodWhileTravelingArticlePage
            post={HALAL_FOOD_TRAVEL_ARTICLE}
            onNavigate={handleNavigate}
          />
        ) : activePage.startsWith('blog/') ? (
          <BlogPostDetailPage
            post={
              BLOG_POSTS.find(p => activePage.includes(p.slug)) || MAKKAH_ARTICLE
            }
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            {/* Section 1: Hero Section */}
            <Hero
              selectedLanguage={selectedLanguageCode}
              onExploreClick={() => handleNavigate('destinations')}
              onFindTripClick={() => handleNavigate('destinations')}
              onSpecialOfferClick={() => handleNavigate('umrah')}
            />

            {/* Global Travel & Route Search Widget */}
            <BookingSearchWidget 
              selectedLanguage={selectedLanguageCode}
              onSearchSubmit={handleSearchSubmit} 
            />

            {/* Section 2: Featured Categories (Flights, Hotels, Umrah Pilgrims, Food & Travel, Travel Tools, Destinations) */}
            <TravelCategories
              categories={TRAVEL_CATEGORIES}
              onSelectCategory={(category: TravelCategory) => {
                if (category.id === 'cat-umrah' || category.id === 'umrah-pilgrims') {
                  handleNavigate('umrah');
                } else if (category.id === 'cat-food' || category.id === 'food-travel') {
                  handleNavigate('food');
                } else if (category.id === 'cat-tools' || category.id === 'travel-tools') {
                  handleNavigate('tools');
                } else if (category.id === 'cat-destinations' || category.id === 'destinations') {
                  handleNavigate('destinations');
                } else if (category.id === 'cat-hotels') {
                  handleNavigate('hotels');
                } else if (category.id === 'cat-flights' || category.id === 'flights') {
                  handleNavigate('flights');
                } else {
                  handleNavigate('flights');
                }
              }}
            />

            {/* Dedicated Flights Section with Live Aviasales Partner Integration */}
            <FlightsSection
              currency={currencyConfig}
              onNavigate={handleNavigate}
              onBookAffiliate={handleTriggerAffiliate}
            />

        {/* Section 3: Popular Destinations (8 Specific Global & Pilgrimage Hubs) */}
        <PopularDestinations
          destinations={POPULAR_DESTINATIONS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onDestinationClick={(dest) => {
            setQuickViewItem(dest);
            setQuickViewType('destination');
          }}
          onBookAffiliate={(dest) => {
            const converted = Math.round(dest.startingPrice * currencyConfig.rateToUSD);
            handleTriggerAffiliate({
              title: `${dest.name}, ${dest.country}`,
              partnerName: dest.partnerName,
              affiliateUrl: dest.affiliateUrl,
              price: `${currencyConfig.symbol}${converted.toLocaleString()}`,
              image: dest.image
            });
          }}
          onViewFlights={(dest) => {
            let destCode = 'JED';
            const name = dest.name.toLowerCase();
            if (name.includes('madinah') || name.includes('medina')) destCode = 'MED';
            else if (name.includes('dubai')) destCode = 'DXB';
            else if (name.includes('istanbul')) destCode = 'IST';
            else if (name.includes('london')) destCode = 'LHR';
            else if (name.includes('york')) destCode = 'JFK';
            else if (name.includes('dhaka')) destCode = 'DAC';
            else if (name.includes('kuala') || name.includes('lumpur')) destCode = 'KUL';
            else if (name.includes('paris')) destCode = 'CDG';
            else if (name.includes('cairo')) destCode = 'CAI';
            else if (name.includes('doha')) destCode = 'DOH';
            else if (name.includes('singapore')) destCode = 'SIN';
            else if (name.includes('riyadh')) destCode = 'RUH';
            else if (name.includes('alula')) destCode = 'ULH';

            const origin = searchState.fromLocation || 'Houston (IAH)';
            const affiliateUrl = buildAviasalesRouteUrl(origin, destCode);
            try {
              window.open(affiliateUrl, '_blank', 'noopener,noreferrer');
            } catch {
              // popup fallback handled by modal
            }
            const converted = Math.round(dest.startingPrice * currencyConfig.rateToUSD);
            handleTriggerAffiliate({
              title: `Flights to ${dest.name} (${destCode})`,
              partnerName: 'Aviasales Verified Flights',
              affiliateUrl,
              price: `${currencyConfig.symbol}${converted.toLocaleString()}`,
              image: dest.image
            });
          }}
          currency={currencyConfig}
          selectedLanguage={selectedLanguageCode}
          onNavigate={handleNavigate}
        />

        {/* Section 4: Umrah Pilgrims Highlight Section */}
        <UmrahPilgrimsSection onNavigate={handleNavigate} />

        {/* Section 5: Food & Travel Section */}
        <FoodAndTravelSection onNavigate={handleNavigate} />

        {/* Section 6: Travel Tools Section */}
        <TravelToolsSection
          currentCurrency={currencyConfig}
          onCurrencyChange={handleSelectCurrency}
          onNavigate={handleNavigate}
        />

        {/* Section 7: Why Choose Travel DuurDesh */}
        <WhyChooseSection />

        {/* Featured Global Deals & Packages */}
        <FeaturedDeals
          deals={FEATURED_DEALS}
          onDealClick={(deal) => {
            setQuickViewItem(deal);
            setQuickViewType('deal');
          }}
          onBookDealAffiliate={(deal) => {
            const converted = Math.round(deal.discountedPrice * currencyConfig.rateToUSD);
            handleTriggerAffiliate({
              title: deal.title,
              partnerName: deal.partnerName,
              affiliateUrl: deal.affiliateUrl,
              price: `${currencyConfig.symbol}${converted.toLocaleString()}`,
              image: deal.image
            });
          }}
          currency={currencyConfig}
        />

        {/* Editorial Inspiration & Travel Guides */}
        <TravelInspiration
          articles={TRAVEL_ARTICLES}
          onArticleClick={(article) => setActiveArticle(article)}
        />

        {/* Verified Pilgrim & Traveler Reviews */}
        <TestimonialsSection testimonials={TESTIMONIALS} />

        {/* Section: Plan Your Next Journey */}
        <CallToActionSection
          onNavigate={handleNavigate}
          onExploreDestinations={() => handleNavigate('destinations')}
          onSearchFlightsHotels={() => handleNavigate('flights')}
        />

        {/* Newsletter & Updates */}
        <NewsletterCTA />
          </>
        )}
      </main>

      {/* 12. Multi-column Comprehensive Footer */}
      <Footer 
        selectedLanguage={currentLanguage}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onSelectLanguage={handleSelectLanguage}
        onNavigate={handleNavigate}
      />

      {/* Modals & Slide-out Drawers */}
      {/* 20 Languages Selection Modal */}
      <LanguageModal
        isOpen={isLanguageModalOpen}
        onClose={() => setIsLanguageModalOpen(false)}
        selectedLanguageCode={selectedLanguageCode}
        onSelectLanguage={(lang) => {
          handleSelectLanguage(lang.code);
        }}
      />

      {/* Transparent Affiliate Partner Redirect Interstitial Modal */}
      <AffiliateRedirectModal
        isOpen={isRedirectModalOpen}
        onClose={() => setIsRedirectModalOpen(false)}
        target={redirectTarget}
      />

      {/* Item Quick View Modal */}
      <QuickViewModal
        isOpen={!!quickViewItem}
        onClose={() => setQuickViewItem(null)}
        item={quickViewItem}
        itemType={quickViewType}
        onBookAffiliate={(target) => {
          setQuickViewItem(null);
          handleTriggerAffiliate(target);
        }}
        isWishlisted={quickViewItem ? wishlistIds.includes(quickViewItem.id) : false}
        onToggleWishlist={handleToggleWishlist}
        currency={currencyConfig}
      />

      {/* Wishlist Saved Trips Slide-out Drawer */}
      <FavoritesDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        savedItems={savedDestinations}
        onRemoveWishlist={handleToggleWishlist}
        onClearAll={handleClearWishlist}
        onBookAffiliate={handleTriggerAffiliate}
        currency={currencyConfig}
      />

      {/* Article Full Reader Modal */}
      <ArticleModal
        isOpen={!!activeArticle}
        onClose={() => setActiveArticle(null)}
        article={activeArticle}
        onExploreDestinations={() => {
          setActiveArticle(null);
          scrollToSection('destinations');
        }}
      />

      {/* Search Results Filter Modal */}
      <SearchResultsModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        searchState={searchState}
        destinations={POPULAR_DESTINATIONS}
        deals={FEATURED_DEALS}
        experiences={TRAVEL_EXPERIENCES}
        onBookAffiliate={(target) => {
          setIsSearchModalOpen(false);
          handleTriggerAffiliate(target);
        }}
        currency={currencyConfig}
      />
    </div>
  );
}
