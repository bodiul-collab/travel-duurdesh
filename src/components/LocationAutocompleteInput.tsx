import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, X, Check, Globe, ChevronDown, Loader2, Building2 } from 'lucide-react';
import {
  searchAirports,
  AirportOption,
  formatAirportSelection,
  TOP_POPULAR_CODES,
  AIRPORT_REGIONS,
  GLOBAL_AIRPORTS
} from '../data/airportsData';
import {
  fetchAviasalesPlaces,
  AviasalesPlace,
  getCountryFlagEmoji,
  mapPlaceToAirportOption
} from '../utils/aviasalesAutocomplete';
import { registerPlaceIata } from '../utils/iataRegistry';

interface LocationAutocompleteInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  isDestination?: boolean;
  type?: 'flights' | 'hotels' | 'packages' | 'experiences';
  onSelectLocation?: (selectedValue: string) => void;
}

const HOTEL_POPULAR_DESTINATIONS: {
  city: string;
  country: string;
  code: string;
  region: AirportOption['region'];
  countryCode: string;
  subtitle: string;
}[] = [
  { city: 'Makkah', country: 'Saudi Arabia', code: 'JED', region: 'Saudi Arabia', countryCode: 'SA', subtitle: 'Masjid al-Haram & Clock Tower District' },
  { city: 'Madinah', country: 'Saudi Arabia', code: 'MED', region: 'Saudi Arabia', countryCode: 'SA', subtitle: 'Al-Masjid an-Nabawi & Central Markaziyah' },
  { city: 'Dubai', country: 'United Arab Emirates', code: 'DXB', region: 'Middle East', countryCode: 'AE', subtitle: 'Downtown, Marina & Palm Jumeirah' },
  { city: 'Istanbul', country: 'Turkey', code: 'IST', region: 'Middle East', countryCode: 'TR', subtitle: 'Sultanahmet, Galata & Bosphorus' },
  { city: 'Kuala Lumpur', country: 'Malaysia', code: 'KUL', region: 'Asia-Pacific', countryCode: 'MY', subtitle: 'KLCC Petronas Towers & Bukit Bintang' },
  { city: 'Singapore', country: 'Singapore', code: 'SIN', region: 'Asia-Pacific', countryCode: 'SG', subtitle: 'Marina Bay, Bugis & Orchard' },
  { city: 'Dhaka', country: 'Bangladesh', code: 'DAC', region: 'South Asia', countryCode: 'BD', subtitle: 'Gulshan, Banani & Uttara' },
  { city: 'London', country: 'United Kingdom', code: 'LHR', region: 'Europe', countryCode: 'GB', subtitle: 'Paddington, Kensington & Westminster' },
  { city: 'New York', country: 'United States', code: 'JFK', region: 'Americas', countryCode: 'US', subtitle: 'Midtown Manhattan & Central Park' },
  { city: 'Doha', country: 'Qatar', code: 'DOH', region: 'Middle East', countryCode: 'QA', subtitle: 'West Bay, Souq Waqif & Pearl' },
  { city: 'Jeddah', country: 'Saudi Arabia', code: 'JED', region: 'Saudi Arabia', countryCode: 'SA', subtitle: 'Red Sea Corniche & Al-Balad' },
  { city: 'AlUla', country: 'Saudi Arabia', code: 'ULH', region: 'Saudi Arabia', countryCode: 'SA', subtitle: 'Hegra Heritage & Desert Resorts' },
  { city: 'Paris', country: 'France', code: 'CDG', region: 'Europe', countryCode: 'FR', subtitle: 'Champs-Élysées, Louvre & Le Marais' },
  { city: 'Tokyo', country: 'Japan', code: 'HND', region: 'Asia-Pacific', countryCode: 'JP', subtitle: 'Shinjuku, Shibuya & Ginza' },
  { city: 'Cairo', country: 'Egypt', code: 'CAI', region: 'Middle East', countryCode: 'EG', subtitle: 'Zamalek, Downtown Nile & Giza' },
  { city: 'Bangkok', country: 'Thailand', code: 'BKK', region: 'Asia-Pacific', countryCode: 'TH', subtitle: 'Sukhumvit, Siam & Riverside' },
  { city: 'Bali', country: 'Indonesia', code: 'DPS', region: 'Asia-Pacific', countryCode: 'ID', subtitle: 'Ubud, Seminyak & Nusa Dua' },
  { city: 'Toronto', country: 'Canada', code: 'YYZ', region: 'Americas', countryCode: 'CA', subtitle: 'Downtown Core & Entertainment District' }
];

export const LocationAutocompleteInput: React.FC<LocationAutocompleteInputProps> = ({
  label,
  value,
  onChange,
  placeholder = 'City or 3-letter IATA code (e.g. SDF, LHR, DXB, DAC)',
  isDestination = false,
  type = 'flights',
  onSelectLocation
}) => {
  const isHotelMode = type === 'hotels';

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(value);
  const [isTypingQuery, setIsTypingQuery] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [remotePlaces, setRemotePlaces] = useState<AviasalesPlace[]>([]);
  const [isLoadingRemote, setIsLoadingRemote] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const skipNextValueSyncRef = useRef(false);
  const justFocusedRef = useRef(false);

  // Sync internal input state when parent externally changes value (e.g. Swap or preset)
  useEffect(() => {
    if (skipNextValueSyncRef.current) {
      skipNextValueSyncRef.current = false;
      return;
    }
    setSearchQuery(value);
    setIsTypingQuery(false);
  }, [value]);

  const cleanQuery = searchQuery.trim();

  // Query live global cities & airports whenever user is actively typing
  useEffect(() => {
    if (!isTypingQuery || cleanQuery.length < 2) {
      setRemotePlaces([]);
      setIsLoadingRemote(false);
      return;
    }

    const controller = new AbortController();
    setIsLoadingRemote(true);

    const timer = setTimeout(async () => {
      try {
        const places = await fetchAviasalesPlaces(cleanQuery, controller.signal);
        setRemotePlaces(places);
      } catch {
        setRemotePlaces([]);
      } finally {
        setIsLoadingRemote(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [cleanQuery, isTypingQuery]);

  // Search filtered local entries (pass currentValue ONLY when not actively typing so opening a filled box shows browseable options)
  const localSuggestions = useMemo(() => {
    const queryToUse = isTypingQuery ? searchQuery : '';
    const baseAirports = searchAirports(
      queryToUse,
      selectedRegion,
      isTypingQuery ? undefined : value
    );

    if (!isHotelMode) {
      return baseAirports;
    }

    // In hotel mode, prioritize popular hotel hubs such as Makkah, Bali, etc. first
    const qLower = queryToUse.trim().toLowerCase();
    const hotelHubMatches: (AirportOption & { countryCode?: string })[] = HOTEL_POPULAR_DESTINATIONS
      .filter((h) => {
        if (selectedRegion !== 'all' && h.region !== selectedRegion) return false;
        if (!qLower) return true;
        return (
          h.city.toLowerCase().includes(qLower) ||
          h.country.toLowerCase().includes(qLower) ||
          h.subtitle.toLowerCase().includes(qLower) ||
          h.code.toLowerCase() === qLower
        );
      })
      .map((h) => ({
        code: h.code,
        city: h.city,
        country: h.country,
        name: h.subtitle,
        region: h.region,
        countryCode: h.countryCode,
        isPopular: true
      }));

    const seenCityCountry = new Set(
      hotelHubMatches.map((m) => `${m.city.toLowerCase()}|${m.country.toLowerCase()}`)
    );

    const dedupedAirports = baseAirports.filter((a) => {
      const key = `${a.city.toLowerCase()}|${a.country.toLowerCase()}`;
      if (seenCityCountry.has(key)) return false;
      seenCityCountry.add(key);
      return true;
    });

    return [...hotelHubMatches, ...dedupedAirports];
  }, [searchQuery, selectedRegion, value, isTypingQuery, isHotelMode]);

  // Combine local matches with live remote database matches
  const suggestions: (AirportOption & { countryCode?: string; isLiveIata?: boolean })[] = useMemo(() => {
    if (!isTypingQuery || !cleanQuery) {
      return localSuggestions;
    }

    const seenKeys = new Set<string>();
    const exactMatches: (AirportOption & { countryCode?: string; isLiveIata?: boolean })[] = [];
    const otherMatches: (AirportOption & { countryCode?: string; isLiveIata?: boolean })[] = [];
    const queryLower = cleanQuery.toLowerCase();

    for (const local of localSuggestions) {
      const uniqueKey = isHotelMode
        ? `${local.city.toLowerCase()}-${local.country.toLowerCase()}`
        : local.code.toUpperCase();
      if (!seenKeys.has(uniqueKey)) {
        seenKeys.add(uniqueKey);
        if (
          local.city.toLowerCase() === queryLower ||
          local.code.toLowerCase() === queryLower
        ) {
          exactMatches.push(local);
        } else {
          otherMatches.push(local);
        }
      }
    }

    if (remotePlaces.length > 0) {
      // In hotel mode, prefer city entries over individual terminals
      const orderedRemote = isHotelMode
        ? [
            ...remotePlaces.filter((p) => p.type === 'city'),
            ...remotePlaces.filter((p) => p.type !== 'city')
          ]
        : remotePlaces;

      for (const place of orderedRemote) {
        const opt = mapPlaceToAirportOption(place);
        const uniqueKey = isHotelMode
          ? `${opt.city.toLowerCase()}-${opt.country.toLowerCase()}`
          : place.code.toUpperCase();

        if (!seenKeys.has(uniqueKey)) {
          seenKeys.add(uniqueKey);
          const combinedOpt = {
            ...opt,
            countryCode: place.country_code,
            isLiveIata: true
          };

          if (
            opt.city.toLowerCase() === queryLower ||
            place.code.toLowerCase() === queryLower
          ) {
            exactMatches.unshift(combinedOpt);
          } else {
            otherMatches.push(combinedOpt);
          }
        }
      }
    }

    let combined = [...exactMatches, ...otherMatches];

    if (selectedRegion !== 'all') {
      combined = combined.filter((item) => item.region === selectedRegion);
    }

    return combined;
  }, [localSuggestions, remotePlaces, cleanQuery, selectedRegion, isTypingQuery, isHotelMode]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [cleanQuery, selectedRegion]);

  useEffect(() => {
    if (listRef.current && highlightedIndex >= 0) {
      const highlightedEl = listRef.current.querySelector(
        `[data-item-index="${highlightedIndex}"]`
      ) as HTMLElement | null;
      if (highlightedEl) {
        highlightedEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setIsTypingQuery(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const formatSelectionForMode = (airport: AirportOption): string => {
    if (isHotelMode) {
      return `${airport.city}, ${airport.country}`;
    }
    return formatAirportSelection(airport);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    skipNextValueSyncRef.current = true;
    setSearchQuery(text);
    setIsTypingQuery(text.trim().length > 0);
    onChange(text);
    if (!isOpen) setIsOpen(true);
  };

  const handleSelectAirport = (airport: AirportOption) => {
    registerPlaceIata(airport.city, airport.name, airport.code);
    const formatted = formatSelectionForMode(airport);
    skipNextValueSyncRef.current = true;
    setSearchQuery(formatted);
    setIsTypingQuery(false);
    onChange(formatted);
    onSelectLocation?.(formatted);
    setIsOpen(false);
  };

  const handleSelectQuickItem = (code: string, city: string, country: string) => {
    registerPlaceIata(city, undefined, code);
    const formatted = isHotelMode
      ? `${city}, ${country}`
      : `${city} (${code.toUpperCase()})`;
    skipNextValueSyncRef.current = true;
    setSearchQuery(formatted);
    setIsTypingQuery(false);
    onChange(formatted);
    onSelectLocation?.(formatted);
    setIsOpen(false);
  };

  const handleSelectCustomCode = () => {
    const upper = cleanQuery.toUpperCase();
    registerPlaceIata(undefined, undefined, upper);
    const known = !isHotelMode
      ? GLOBAL_AIRPORTS.find((a) => a.code.toUpperCase() === upper)
      : undefined;
    if (known) {
      handleSelectAirport(known);
    } else {
      skipNextValueSyncRef.current = true;
      setSearchQuery(cleanQuery);
      setIsTypingQuery(false);
      onChange(cleanQuery);
      onSelectLocation?.(cleanQuery);
      setIsOpen(false);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    skipNextValueSyncRef.current = true;
    setSearchQuery('');
    setIsTypingQuery(false);
    setSelectedRegion('all');
    onChange('');
    setRemotePlaces([]);
    inputRef.current?.focus();
    setIsOpen(true);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    justFocusedRef.current = true;
    setIsOpen(true);
    setIsTypingQuery(false);
    e.target.select();
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLInputElement>) => {
    if (justFocusedRef.current) {
      e.preventDefault();
      justFocusedRef.current = false;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        suggestions.length > 0 ? (prev + 1) % suggestions.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        suggestions.length > 0
          ? (prev - 1 + suggestions.length) % suggestions.length
          : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (suggestions.length > 0 && highlightedIndex >= 0 && suggestions[highlightedIndex]) {
        handleSelectAirport(suggestions[highlightedIndex]);
      } else if (suggestions.length > 0) {
        handleSelectAirport(suggestions[0]);
      } else if (cleanQuery.length > 0) {
        handleSelectCustomCode();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setIsTypingQuery(false);
    }
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <div className="flex items-center justify-between mb-1">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5E6B82]">
            {label}
          </label>
          <span className="text-[10px] text-[#0969E8] font-semibold">
            {isHotelMode ? 'Any City Worldwide' : 'IATA Code or City'}
          </span>
        </div>
      )}

      {/* Input container */}
      <div
        className={`flex items-center gap-2 p-2.5 sm:p-3 rounded-xl border transition-all bg-[#F8FAFC] min-h-[44px] ${
          isOpen
            ? 'border-[#0969E8] ring-2 ring-[#0969E8]/10 bg-white shadow-xs'
            : 'border-[#E2E8F0] hover:border-[#0969E8]'
        }`}
      >
        {isHotelMode ? (
          <Building2
            className={`w-4 h-4 shrink-0 transition-colors ${
              isDestination ? 'text-[#0969E8]' : 'text-[#0969E8]'
            }`}
          />
        ) : (
          <MapPin
            className={`w-4 h-4 shrink-0 transition-colors ${
              isDestination ? 'text-[#FF5A5F]' : 'text-[#0969E8]'
            }`}
          />
        )}

        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onMouseUp={handleMouseUp}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-semibold text-[#101C36] placeholder:text-gray-400 focus:outline-none"
        />

        {searchQuery ? (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-200/60 transition-colors cursor-pointer shrink-0"
            aria-label="Clear location input"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider hidden sm:inline shrink-0">
            {isHotelMode ? 'e.g. Dubai, Makkah' : 'e.g. SDF, LHR'}
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            setIsOpen(!isOpen);
            if (!isOpen) {
              setIsTypingQuery(false);
              inputRef.current?.focus();
            }
          }}
          className="p-1 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer shrink-0"
          title={isHotelMode ? 'Toggle city list' : 'Toggle airport list'}
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Autocomplete Dropdown List */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 p-2.5 z-50 max-h-[420px] overflow-hidden flex flex-col animate-fadeIn">
          {/* Header Banner */}
          <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#F0F7FF] rounded-xl border border-[#D0E6FF] mb-2 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-[#0969E8] font-bold">
              <Globe className="w-3.5 h-3.5 text-[#0969E8]" />
              <span>
                {isHotelMode ? 'Worldwide Hotel Cities Directory' : 'Worldwide Airport Directory'}
              </span>
            </div>
            {isLoadingRemote ? (
              <span className="flex items-center gap-1 text-[10px] text-[#0969E8] font-bold">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Searching Live Database...</span>
              </span>
            ) : (
              <span className="text-[10px] bg-[#0969E8] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {isHotelMode ? 'Global Cities' : 'Instant IATA Lookup'}
              </span>
            )}
          </div>

          {/* Quick Select Popular Hubs */}
          <div className="mb-2 shrink-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 mb-1 flex items-center justify-between">
              <span>{isHotelMode ? 'Popular Hotel Cities:' : 'Popular Airport Hubs:'}</span>
              <span className="text-[9px] text-gray-400 font-normal">Click to select</span>
            </div>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1 px-1">
              {(isHotelMode ? HOTEL_POPULAR_DESTINATIONS.slice(0, 12) : TOP_POPULAR_CODES).map((item) => {
                const isSelected = isHotelMode
                  ? value.toLowerCase().includes(item.city.toLowerCase())
                  : value.toLowerCase().includes(item.code.toLowerCase()) ||
                    value.toLowerCase().includes(item.city.toLowerCase());

                return (
                  <button
                    key={`${item.code}-${item.city}`}
                    type="button"
                    onClick={() => handleSelectQuickItem(item.code, item.city, item.country)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer border min-h-[30px] ${
                      isSelected
                        ? 'bg-[#0969E8] text-white border-[#0969E8] shadow-xs'
                        : 'bg-white hover:bg-[#EAF2FB] hover:border-[#0969E8] text-[#101C36] border-gray-200'
                    }`}
                    title={`${item.city}, ${item.country}`}
                  >
                    {isHotelMode ? (
                      <>
                        <span>{item.city}</span>
                        <span className="text-[9px] font-normal opacity-80">{item.country}</span>
                      </>
                    ) : (
                      <>
                        <span className="font-mono">{item.code}</span>
                        <span className="text-[9px] font-normal opacity-80">{item.city}</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-gray-100 pb-1.5 mb-1.5 px-1 shrink-0">
            {AIRPORT_REGIONS.map((reg) => (
              <button
                key={reg.id}
                type="button"
                onClick={() => setSelectedRegion(reg.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-colors cursor-pointer min-h-[28px] ${
                  selectedRegion === reg.id
                    ? 'bg-[#071B49] text-white shadow-xs'
                    : 'bg-gray-100 text-[#5E6B82] hover:bg-gray-200'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>

          {/* Scrollable Results List */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto custom-scrollbar space-y-1 pr-0.5"
          >
            {suggestions.length > 0 ? (
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 py-1 flex items-center justify-between">
                  <span>Matching Locations ({suggestions.length})</span>
                  {isTypingQuery && cleanQuery && <span>Query: "{cleanQuery}"</span>}
                </div>

                {suggestions.map((airport, index) => {
                  const isCurrentSelection = isHotelMode
                    ? value.toLowerCase().includes(airport.city.toLowerCase())
                    : value.toLowerCase().includes(airport.code.toLowerCase()) ||
                      value.toLowerCase() === airport.city.toLowerCase();

                  const isHighlighted = index === highlightedIndex;
                  const isExactMatch =
                    isTypingQuery &&
                    cleanQuery.length >= 2 &&
                    (airport.code.toLowerCase() === cleanQuery.toLowerCase() ||
                      airport.city.toLowerCase() === cleanQuery.toLowerCase());

                  const flagEmoji = airport.countryCode
                    ? getCountryFlagEmoji(airport.countryCode)
                    : '';

                  return (
                    <button
                      key={`${airport.code}-${airport.city}-${airport.name}-${index}`}
                      type="button"
                      data-item-index={index}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      onClick={() => handleSelectAirport(airport)}
                      className={`w-full text-left px-3 py-2 sm:py-2.5 rounded-xl text-xs flex items-center justify-between gap-2.5 transition-all cursor-pointer min-h-[44px] ${
                        isHighlighted
                          ? 'bg-[#EAF2FB] text-[#0969E8] ring-1 ring-[#0969E8]/30 shadow-xs'
                          : isExactMatch
                          ? 'bg-blue-50/60 border border-blue-200 text-[#101C36]'
                          : 'hover:bg-[#F8FAFC] text-[#1E293B]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {isHotelMode ? (
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                              isHighlighted || isExactMatch
                                ? 'bg-[#0969E8] text-white border-[#0969E8]'
                                : 'bg-white text-[#0969E8] border-blue-200'
                            }`}
                          >
                            {flagEmoji ? (
                              <span className="text-base leading-none">{flagEmoji}</span>
                            ) : (
                              <MapPin className="w-4 h-4" />
                            )}
                          </span>
                        ) : (
                          <span
                            className={`px-2 py-1 rounded-lg font-mono font-bold text-xs tracking-wider shrink-0 transition-colors border ${
                              isHighlighted || isExactMatch
                                ? 'bg-[#0969E8] text-white border-[#0969E8] shadow-xs'
                                : 'bg-white text-[#0969E8] border-blue-200 shadow-2xs'
                            }`}
                          >
                            {airport.code}
                          </span>
                        )}

                        <div className="truncate min-w-0">
                          <div className="font-bold text-[#101C36] truncate flex items-center gap-1.5">
                            {!isHotelMode && flagEmoji && (
                              <span className="text-sm shrink-0">{flagEmoji}</span>
                            )}
                            <span className="truncate">{airport.city}</span>
                            <span className="font-normal text-gray-500 shrink-0">
                              ({airport.country})
                            </span>
                            {isExactMatch && (
                              <span className="text-[9px] bg-[#0969E8] text-white font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider shrink-0">
                                Exact Match
                              </span>
                            )}
                            {airport.isLiveIata && !isExactMatch && (
                              <span className="text-[9px] bg-blue-50 text-[#0969E8] border border-blue-200/60 font-semibold px-1.5 py-0.2 rounded-md shrink-0">
                                {isHotelMode ? 'City' : 'Live IATA'}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-gray-500 truncate">
                            {airport.name}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-gray-400 hidden sm:inline font-medium">
                          {airport.region}
                        </span>
                        {isCurrentSelection && (
                          <Check className="w-4 h-4 text-[#0969E8] shrink-0" />
                        )}
                      </div>
                    </button>
                  );
                })}

                {isTypingQuery && cleanQuery.length >= 2 && (
                  <button
                    type="button"
                    onClick={handleSelectCustomCode}
                    className="w-full text-left mt-2 px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 bg-[#F8FAFC] hover:bg-[#EAF2FB] border border-dashed border-gray-300 hover:border-[#0969E8] transition-all cursor-pointer text-gray-600 hover:text-[#0969E8]"
                  >
                    <div className="truncate">
                      <span className="font-semibold">
                        {isHotelMode ? `Search hotels in "${cleanQuery}"` : "Can't find your location?"}
                      </span>{' '}
                      {!isHotelMode && (
                        <span className="text-gray-500">Search with custom text "{cleanQuery}"</span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-[#0969E8] uppercase tracking-wider shrink-0">
                      Use City
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <div className="p-4 text-center text-xs text-[#5E6B82] space-y-2">
                <p className="font-semibold text-[#101C36]">
                  No cached match for "{searchQuery}"
                </p>
                <p className="text-[11px] text-gray-400">
                  {isHotelMode
                    ? 'You can search any city or destination worldwide on Agoda directly.'
                    : 'You can search by 3-letter IATA code (e.g. SDF, LHR, DXB), city name, or full airport name.'}
                </p>
                {cleanQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSelectCustomCode}
                    className="mt-2 px-3.5 py-2 bg-[#0969E8] text-white rounded-xl font-bold text-xs cursor-pointer hover:bg-[#0759c5] transition-colors shadow-xs"
                  >
                    Use "{cleanQuery}"
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
