import React, { useState } from 'react';
import {
  Clock,
  Tag,
  Share2,
  ChefHat,
  UtensilsCrossed,
  Refrigerator,
  ShoppingBasket,
  ShieldCheck,
  Sparkles,
  BookOpen,
  ExternalLink,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  CheckSquare,
  Square,
  CalendarDays,
  Home,
  Users,
  Compass,
  Building2,
  FileText,
  Store,
  AlertCircle,
  Flame
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs';
import { BlogPost, COOKING_WHILE_TRAVELING_ARTICLE } from '../data/blogData';

interface CookingWhileTravelingArticlePageProps {
  post?: BlogPost;
  onNavigate: (pageId: string) => void;
}

export const CookingWhileTravelingArticlePage: React.FC<
  CookingWhileTravelingArticlePageProps
> = ({ post = COOKING_WHILE_TRAVELING_ARTICLE, onNavigate }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(post.canonicalUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const kitchenVerificationItems = [
    {
      id: 'kit-1',
      text: 'Confirm in the Airbnb or rental listing’s Amenities section whether a private full kitchen or kitchenette is included (never assume one is provided).'
    },
    {
      id: 'kit-2',
      text: 'Verify refrigerator and freezer availability, especially if staying several days or storing fresh proteins and dairy.'
    },
    {
      id: 'kit-3',
      text: 'Check whether a working stove, cooktop, oven, or microwave is available and matches the meals you plan to cook.'
    },
    {
      id: 'kit-4',
      text: 'Look for pots, pans, cooking utensils, knives, cutting boards, plates, bowls, and cutlery in listing photos or descriptions.'
    },
    {
      id: 'kit-5',
      text: 'Confirm basic cleaning supplies such as dish soap, sponges, paper towels, and trash bags are stocked—or plan to pick them up locally.'
    },
    {
      id: 'kit-6',
      text: 'Read the property’s House Rules carefully for any cooking restrictions, quiet hours, or shared-kitchen guidelines, and message the host if anything is unclear.'
    }
  ];

  const threeDayPlan = [
    {
      day: 'Day 1: Arrival & Settling In',
      breakfast:
        'Simple boiled or scrambled eggs with toasted bread, fresh fruit, and tea or coffee after checking kitchen essentials.',
      lunch:
        'Quick chicken or spiced chickpea wraps using flatbread, bagged salad greens, cucumber, and yogurt or mild sauce.',
      dinner:
        'One-pot vegetable and chicken rice or a comforting bowl of lentil soup with warm bread—easy to cook and minimal cleanup on travel day.'
    },
    {
      day: 'Day 2: Exploring Local Neighborhoods',
      breakfast:
        'Oatmeal or toast topped with sliced banana and honey, paired with hot tea before heading out for morning sightseeing.',
      lunch:
        'Packed sandwiches or fruit and nut snacks while exploring museums and parks, or a vetted local halal cafe stop.',
      dinner:
        'Homemade family dinner featuring steamed rice, lightly sauteed seasonal greens, and a homestyle chicken or fish dish inspired by Bengali cooking.'
    },
    {
      day: 'Day 3: Relaxed Pace & Using Leftovers',
      breakfast:
        'Vegetable omelet using remaining onions, tomatoes, and herbs alongside toast and fresh seasonal fruit.',
      lunch:
        'Mixed vegetable pasta tossed in olive oil, garlic, and leftover roasted vegetables or grilled chicken.',
      dinner:
        'Simple vegetable soup or stir-fried rice designed to finish perishable groceries cleanly before checkout.'
    }
  ];

  const faqItems = [
    {
      question: 'Can I cook in an Airbnb?',
      answer:
        'In many Airbnb listings and vacation apartments, yes—guests can prepare meals when a kitchen or kitchenette is included and permitted under the property’s house rules. However, permission to cook is never automatic or unlimited. According to Airbnb’s listing structure, each host specifies exact kitchen amenities and House Rules individually. Private rooms, studio suites, or heritage guesthouses may only permit light heating with a kettle or microwave, or may restrict heavy frying or late-night cooking. Always read the Amenities list and House Rules before booking.'
    },
    {
      question: 'Does every Airbnb have a kitchen?',
      answer:
        'No. Not every Airbnb or vacation rental includes a kitchen. While entire apartments and family homes commonly feature full kitchens, many private rooms, boutique suites, and budget stays offer no cooking facilities or provide only a mini-fridge and electric kettle. Even listings marked with a "kitchenette" may lack a stove or oven. Check the listing amenities filter and review the kitchen photos carefully before reserving.'
    },
    {
      question: 'What should I check before booking an apartment?',
      answer:
        'Before booking a holiday apartment, verify whether the kitchen is private or shared, confirm that a refrigerator, freezer, and stove or cooktop are included, check if pots, pans, knives, plates, and basic utensils are supplied, and inspect the House Rules for any cooking limitations or extra cleaning expectations. If photos do not clearly show the appliances or cookware you need, message the host through the booking platform prior to confirming.'
    },
    {
      question: 'Is cooking while traveling cheaper than eating out?',
      answer:
        'Sometimes, though it is not guaranteed in every situation. Whether cooking saves money depends on the nightly cost difference between a full apartment and a standard hotel room, local grocery prices, how long you are staying, and how often your group normally eats at restaurants. For families or longer stays where you buy simple staples and minimize food waste, preparing breakfast and a few dinners can often feel more economical than dining out three times a day—but short one-night stays with specialty ingredients may cost just as much as casual local eateries.'
    },
    {
      question: 'How can Muslim travelers find halal ingredients?',
      answer:
        'Muslim travelers can check supermarket aisles for recognized halal certification symbols, read full ingredient lists carefully to verify seasonings, sauces, dairy enzymes, and gelatin, and look for local halal butcher shops or specialty grocers in major cities. Vegetarian, seafood, and whole-food staples such as rice, lentils, eggs, fresh vegetables, fruit, bread, and plain dairy also make reliable building blocks when certified meat is not immediately nearby. Avoid assuming every meat item or restaurant dish is halal without checking.'
    },
    {
      question: 'Where can I find Bengali recipes while traveling?',
      answer:
        'You can visit Noakhali Kitchen (https://www.noakhalikitchen.com/), a dedicated separate recipe website where travelers and home cooks can browse Bengali cooking ideas, traditional home-style dishes, and everyday family meal inspiration while on the road.'
    },
    {
      question: 'What are some easy meals to prepare in a vacation rental?',
      answer:
        'Great vacation rental meals require minimal cookware and everyday ingredients: scrambled eggs with toast for breakfast, one-pot rice with sauteed vegetables and chicken, simple vegetable pasta, fresh wraps, lentil or vegetable soups, and comforting homestyle curries or stir-fries made with local produce.'
    }
  ];

  return (
    <article className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Breadcrumbs */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Breadcrumbs
            items={[
              { label: 'Home', onClick: () => onNavigate('home') },
              { label: 'Travel & Food Blog', onClick: () => onNavigate('blog') },
              { label: 'Travel Tips', onClick: () => onNavigate('blog') },
              { label: 'Cooking While Traveling' }
            ]}
          />
        </div>
      </div>

      {/* 2. Article Header */}
      <header className="bg-white border-b border-[#E2E8F0] py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0969E8]/10 text-[#0969E8]">
                <Tag className="w-3.5 h-3.5" />
                {post.categoryName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#5E6B82] bg-gray-100 px-2.5 py-1 rounded-full font-medium">
                <Clock className="w-3.5 h-3.5 text-gray-500" />
                {post.readingTime}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#5E6B82] bg-gray-100 px-2.5 py-1 rounded-full font-medium">
                <CalendarDays className="w-3.5 h-3.5 text-gray-500" />
                Published {post.publishedDate}
              </span>
            </div>

            {/* Single H1 Heading */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] tracking-tight leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[#5E6B82] leading-relaxed">
              {post.metaDescription}
            </p>

            {/* Author Byline & Share */}
            <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#D0E6FF]"
                />
                <div>
                  <div className="text-sm font-bold text-[#071B49]">
                    {post.author.name}
                  </div>
                  <div className="text-xs text-[#5E6B82]">
                    Practical Travel Planning • Self-Catering & Family Meal Insights
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#F0F7FF] text-[#0969E8] hover:bg-[#EAF2FB] border border-[#D0E6FF] transition-colors cursor-pointer"
                title="Copy canonical article URL"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? 'Link Copied!' : 'Share Guide'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Hero Photograph Banner */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <figure className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#E2E8F0] bg-white">
          <img
            src={post.heroImage.url}
            alt={post.heroImage.alt}
            className="w-full h-64 sm:h-[420px] object-cover object-center"
          />
          <figcaption className="p-3 sm:p-4 text-xs text-[#5E6B82] bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>{post.heroImage.caption}</span>
            <span className="text-[11px] font-mono text-[#0969E8] shrink-0 font-medium">
              Vacation Rental Kitchen Guide
            </span>
          </figcaption>
        </figure>
      </div>

      {/* 4. Quick Jump Table of Contents */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-[#F0F7FF] rounded-2xl p-5 border border-[#D0E6FF]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8] mb-3">
            <Compass className="w-4 h-4" />
            <span>Article Contents & Quick Jump</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            <a href="#intro" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Introduction
            </a>
            <a href="#why-cook" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Why Cook in a Rental?
            </a>
            <a href="#check-kitchen" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Before Booking: Check the Kitchen
            </a>
            <a href="#essential-groceries" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Essential Groceries to Buy
            </a>
            <a href="#easy-meals" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Easy Meals While Traveling
            </a>
            <a href="#halal-cooking" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Cooking Halal Food Abroad
            </a>
            <a href="#noakhali-kitchen" className="text-[#071B49] hover:text-[#0969E8] font-semibold transition-colors">
              • Recipes at Noakhali Kitchen
            </a>
            <a href="#local-markets" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Shopping at Local Markets
            </a>
            <a href="#kitchen-etiquette" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Kitchen Etiquette & Host Rules
            </a>
            <a href="#meal-plan" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 3-Day Sample Meal Plan
            </a>
            <a href="#families-muslim-tips" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Tips for Families & Muslim Travelers
            </a>
            <a href="#faq" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Frequently Asked Questions
            </a>
          </div>
        </div>
      </div>

      {/* 5. Main Article Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Section 1: Introduction */}
        <section id="intro" className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <ChefHat className="w-4 h-4" />
            <span>Self-Catering Travel Comfort</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Why Cooking While Traveling Has Become a Favorite Habit
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Sampling regional street food and dining at memorable local restaurants is one of the highlights of exploring a new city. Yet after several consecutive days of restaurant menus, long wait times, and rich dining-out portions, many travelers begin craving something quieter and closer to home. Whether you are traveling with young children who eat on an early schedule, managing specific dietary requirements, staying abroad for an extended week, or simply missing familiar comfort flavors, <strong>cooking while traveling</strong> offers a refreshing balance.
            </p>
            <p>
              Booking an Airbnb, holiday apartment, or self-catering vacation rental gives families, couples, and solo travelers a private base where mealtimes can move at a relaxed pace. You do not have to dress up and search for an open café at 7:00 AM just to enjoy warm toast and eggs before a museum visit, nor do you need to navigate unfamiliar late-night menus when everyone is tired after a long day of sightseeing.
            </p>
            <p>
              Preparing a few homemade meals on vacation also adds a memorable cultural dimension to your trip. Stepping into a neighborhood grocery store or morning produce stall connects you with everyday local life—letting you choose fresh seasonal fruit, regional breads, and pantry staples you might never notice from a restaurant table. When paired with clear planning, verified kitchen facilities, and simple home-style inspiration from recipe resources like{' '}
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40 hover:decoration-[#0969E8]"
              >
                Noakhali Kitchen
              </a>
              , cooking in a vacation rental becomes effortless and deeply rewarding.
            </p>
          </div>
        </section>

        {/* Section 2: Why Cook in an Airbnb or Vacation Apartment? */}
        <section id="why-cook" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Home className="w-4 h-4" />
            <span>Benefits of Apartment Stays</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Why Cook in an Airbnb or Vacation Apartment?
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Choosing a holiday apartment with suitable kitchen facilities is not about avoiding local restaurants—rather, cooking in an Airbnb lets you decide <em>when</em> and <em>how</em> you want to dine out. Travelers frequently cite six practical advantages when preparing easy meals while traveling:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  1. Calm Mornings Before Sightseeing
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Making a quick breakfast of eggs, fruit, and tea in your apartment saves morning energy and helps you arrive at popular attractions ahead of midday crowds.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  2. Relaxed Dinners After Busy Days
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  After hours of walking or transit, whipping up a quick one-pot dinner at home lets everyone unwind in comfortable clothes without waiting for restaurant checks.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  3. Control Over Ingredients & Seasoning
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Cooking yourself gives you complete visibility into cooking oils, sodium, spice levels, and allergens—helpful for sensitive stomachs, older relatives, and toddlers.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  4. Family & Kid-Friendly Meal Routines
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Children often eat better when familiar dishes are available alongside new tastes. Keeping milk, snacks, and simple warm meals on hand reduces mealtime stress.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  5. Support for Dietary & Halal Preferences
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  In destinations where halal dining, vegetarian menus, or gluten-free options are scarce, vacation rental cooking ensures you always have safe, nourishing choices.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  6. Enjoying Local Grocery Discovery
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Browsing regional supermarkets and neighborhood food stalls turns simple ingredient shopping into an authentic cultural highlight of your trip.
                </p>
              </div>
            </div>

            <div className="bg-[#F0F7FF] border-l-4 border-[#0969E8] rounded-r-2xl p-4 sm:p-5 text-xs sm:text-sm text-[#334155]">
              <strong className="text-[#071B49] block mb-1">
                Does Cooking Always Save Money?
              </strong>
              Not necessarily. While preparing breakfast or family dinners at home can often feel more economical than restaurant dining for multi-day group trips, real savings depend on several variables: the price difference between an apartment rental and a standard hotel room, local grocery costs, trip length, and how much food goes unused at checkout. Treat vacation rental cooking as a flexibility and comfort advantage first, with potential cost benefits depending on your itinerary.
            </div>
          </div>
        </section>

        {/* Section 3: Before Booking: Check the Kitchen */}
        <section id="check-kitchen" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Refrigerator className="w-4 h-4" />
            <span>Listing Verification</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Before Booking: Check the Airbnb Kitchen and Facilities
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              One of the most common surprises travelers encounter is assuming that every vacation rental includes a fully equipped kitchen. In reality, setups vary widely from property to property. According to official Airbnb listing guidance, travelers should always inspect the individual property’s <strong>Amenities</strong> list and <strong>House Rules</strong> carefully before confirming a reservation, because hosts define both equipment availability and permitted kitchen use independently.
            </p>
            <p>
              A full private kitchen typically means a dedicated space where guests can cook meals, whereas a <strong>kitchenette</strong> might only offer a mini-refrigerator, microwave, and electric kettle without a stove or full sink. Shared listings may limit hours or access. Before clicking reserve, take two minutes to confirm these key details:
            </p>

            {/* Interactive Kitchen Verification Checklist */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E2E8F0] shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F1F5F9]">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49] flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-[#0969E8]" />
                  <span>Pre-Booking Kitchen Verification Checklist</span>
                </h3>
                <span className="text-[11px] font-semibold text-[#0969E8] bg-[#EAF2FB] px-2.5 py-0.5 rounded-full">
                  Interactive
                </span>
              </div>
              <div className="space-y-2">
                {kitchenVerificationItems.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCheck(item.id)}
                      className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-[#F0F7FF] text-[#071B49]'
                          : 'hover:bg-[#F8FAFC] text-[#334155]'
                      }`}
                    >
                      <span className="mt-0.5 text-[#0969E8] shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-400" />
                        )}
                      </span>
                      <span
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isChecked ? 'line-through text-gray-500' : ''
                        }`}
                      >
                        {item.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p>
              Look closely at listing photographs too. Do the photos actually show a stove burner, a medium-sized pot, and counter space for chopping? If any essential item—such as a rice cooker, frying pan, kettle, microwave, or oven—matters for your stay and is missing from the description, send a polite message to the host before booking. Asking ahead saves disappointment at check-in and clarifies expectations on both sides.
            </p>
          </div>
        </section>

        {/* Secondary Image */}
        <figure className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=85"
            alt="Bright vacation apartment kitchen stocked with fresh vegetables, cooking pans, and simple meal prep tools"
            className="w-full h-56 sm:h-72 object-cover"
            loading="lazy"
          />
          <figcaption className="p-3 text-xs text-[#5E6B82] bg-[#F8FAFC] border-t border-[#E2E8F0]">
            Checking stove burners, cookware, and refrigerator space ahead of arrival helps make vacation rental cooking smooth and stress-free.
          </figcaption>
        </figure>

        {/* Section 4: Essential Groceries to Buy */}
        <section id="essential-groceries" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <ShoppingBasket className="w-4 h-4" />
            <span>Smart Pantry Planning</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Essential Groceries to Buy for a Short or Medium Stay
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              When stocking an Airbnb kitchen for a few days, simplicity beats an overflowing pantry. Buying full-size spice jars or oversized bottles for a three-night trip leads to unnecessary waste when packing up to leave. Focus on versatile everyday staples that stretch across multiple meals:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm font-bold text-[#071B49]">Core Grains & Breads</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Small bags of rice, dry pasta, sliced bread, wraps, or rolled oats form quick foundations for breakfast, lunch, and dinner.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm font-bold text-[#071B49]">Eggs & Everyday Vegetables</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  A half-dozen or dozen eggs, onions, garlic, tomatoes, spinach, carrots, and potatoes cover omelets, soups, pastas, and sautés.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm font-bold text-[#071B49]">Fresh Fruit & Ready Snacks</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Bananas, apples, oranges, berries, or seasonal local fruit double as fast breakfasts and easy sightseeing snacks.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm font-bold text-[#071B49]">Cooking Oil & Key Seasonings</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Check what is already stocked first; if needed, buy a small bottle of olive or vegetable oil, salt, black pepper, and one favorite spice blend.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm font-bold text-[#071B49]">Breakfast Beverages & Dairy</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Milk or plant milk, tea bags, coffee, and plain yogurt make early mornings in your holiday apartment effortless.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm font-bold text-[#071B49]">Familiar Flavor Essentials</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Pick up red lentils, ginger, green chilies, turmeric, or cumin if your family enjoys South Asian or home-style comfort cooking.
                </p>
              </div>
            </div>

            <p>
              Buying smaller packages—such as single cartons of broth, loose produce sold by weight, or half loaves of bakery bread—keeps your refrigerator tidy, prevents food waste at checkout, and ensures you only purchase what your household can comfortably enjoy during the trip.
            </p>
          </div>
        </section>

        {/* Section 5: Easy Meals to Prepare While Traveling */}
        <section id="easy-meals" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Flame className="w-4 h-4" />
            <span>Low-Stress Meal Ideas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Easy Meals to Prepare While Traveling
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Cooking in holiday apartments works best when recipes use one or two pots, clean up quickly, and rely on straightforward ingredients. Here are seven reliable ideas you can adapt in almost any rental kitchen:
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Eggs and Toast for Breakfast</strong>
                <span>Scrambled, poached, or omelet-style eggs with sautéed tomato and toasted bread take under ten minutes and keep travelers energized until lunch.</span>
              </li>
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Rice with Vegetables and Simple Protein</strong>
                <span>Steamed white or basmati rice paired with pan-cooked seasoned chicken, fish, or chickpeas and lightly sautéed greens makes a balanced dinner.</span>
              </li>
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Pasta with Fresh Vegetables</strong>
                <span>Boiled pasta tossed with olive oil, garlic, diced tomatoes, spinach, and optional cheese or shredded chicken feeds families effortlessly.</span>
              </li>
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Chicken or Vegetable Wraps</strong>
                <span>Warm tortillas or pita filled with grilled chicken strips, crisp lettuce, cucumber, and yogurt sauce require minimal heat and pack well for outings.</span>
              </li>
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Simple Lentil or Vegetable Soups</strong>
                <span>Red lentils, diced carrots, onion, and mild spices simmer into a comforting, nourishing pot of soup in roughly 25 minutes.</span>
              </li>
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Quick One-Pot Meals</strong>
                <span>Vegetable khichuri, spiced rice skillets, or tomato-chickpea stews keep prep simple and leave only one pot to wash afterward.</span>
              </li>
              <li className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1 md:col-span-2">
                <strong className="text-[#071B49] block">A Homemade Family Dinner</strong>
                <span>Steamed rice served with pan-roasted seasoned chicken or fish, sautéed greens, and warm lentil dal brings everyone around the apartment table for a comforting evening meal.</span>
              </li>
            </ul>

            <div className="bg-white p-5 rounded-2xl border border-[#D0E6FF] space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-[#071B49] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0969E8]" />
                <span>Food Safety Basics in a Vacation Kitchen</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Familiar kitchens make safety habits automatic, while rental kitchens require a quick double-check. Wash hands, cutting boards, and utensils thoroughly with hot soapy water—especially before and after handling raw poultry, meat, or seafood. Confirm the apartment refrigerator feels cold before storing dairy or proteins, refrigerate cooked leftovers promptly rather than leaving food at room temperature, reheat leftovers until steaming hot, and cook poultry and meats thoroughly before serving.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Cooking Halal Food While Traveling */}
        <section id="halal-cooking" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <ShieldCheck className="w-4 h-4" />
            <span>Ingredient Transparency</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Cooking Halal Food While Traveling
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              For Muslim travelers, access to dependable <strong>halal food while traveling</strong> can shape how relaxed a vacation feels. In cities where verified halal restaurants are scattered far apart or primarily serve fast-food fare, having an apartment kitchen lets families prepare nutritious, familiar meals with full confidence in their ingredients.
            </p>
            <p>
              Follow practical verification habits when shopping for halal groceries abroad:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#334155] pl-1">
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Check ingredient labels carefully:</strong> Packaged sauces, stocks, baked goods, cheeses, and snacks can contain animal-derived enzymes, gelatin, lard, or alcohol-based flavorings. Read full ingredient lists before placing items in your basket.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Look for recognized halal-certified products where available:</strong> Large supermarkets in destinations like London, Singapore, Kuala Lumpur, Toronto, or Dubai often stock clearly labeled halal poultry, beef, and packaged foods.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Ask stores and restaurants directly:</strong> Never assume a neighborhood butcher, deli counter, or eatery serves halal meat simply because it sells Middle Eastern, South Asian, or Turkish dishes. Ask politely about meat sourcing and whether dedicated preparation surfaces are used.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Lean on verifiable whole-food meals when needed:</strong> If certified halal meat is unavailable nearby, eggs, fresh fish, lentils, beans, rice, pasta, and seasonal vegetables make hearty, wholesome homemade meals with zero guesswork.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Section 7: PROMOTIONAL SECTION — Noakhali Kitchen */}
        <section
          id="noakhali-kitchen"
          className="rounded-3xl bg-gradient-to-br from-[#071B49] via-[#0A2766] to-[#0969E8] text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-[#4DA3FF]/30 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-[#93C5FD] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#FFB800]" />
              <span>Recommended Recipe Resource</span>
            </div>
            <span className="text-[11px] text-white/75 font-medium">
              Independent Recipe Website
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
            Discover Bengali and Home-Style Recipes with Noakhali Kitchen
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-white/90 leading-relaxed">
            <p>
              Missing the taste of home while traveling? You don’t have to wait until you return home to enjoy a comforting homemade meal. Explore{' '}
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white underline decoration-[#FFB800] underline-offset-4 hover:text-[#93C5FD] transition-colors"
              >
                Noakhali Kitchen
              </a>{' '}
              for Bengali recipes and cooking inspiration. Whether you are preparing a family dinner in a vacation apartment or looking for ideas for your next homemade meal, Noakhali Kitchen can help you discover something delicious.
            </p>
            <p>
              Noakhali Kitchen is a separate recipe website created for readers who love authentic Bengali cooking, traditional home-style dishes, and practical everyday kitchen inspiration. While Travel DuurDesh helps you plan flights, hotels, and travel itineraries, visiting Noakhali Kitchen gives you fresh meal ideas whenever you want warm, familiar flavors in your Airbnb or holiday apartment.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="https://www.noakhalikitchen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F0F7FF] text-[#071B49] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#0969E8]" />
              <span>Explore Recipes at Noakhali Kitchen</span>
              <ExternalLink className="w-4 h-4 text-[#0969E8]" />
            </a>
            <span className="text-xs text-white/75">
              Opens external recipe website: noakhalikitchen.com
            </span>
          </div>
        </section>

        {/* Section 8: Shopping at Local Markets */}
        <section id="local-markets" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Store className="w-4 h-4" />
            <span>Local Food Discovery</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Shopping at Local Markets, Bakeries, and Supermarkets
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Shopping where residents buy their everyday food turns a routine errand into a rich travel memory. Start by locating the nearest neighborhood supermarket, green grocer, or covered food market on your map before arriving so you can pick up essentials smoothly after check-in.
            </p>
            <p>
              Keep a translation camera app ready on your phone when browsing aisles in non-English destinations—it makes reading local product labels, dairy descriptions, allergen warnings, and cooking instructions far easier. Lean toward seasonal produce that looks crisp and vibrant, try regional breads or cheeses, and notice local herbs or grains that add effortless character to simple vacation meals.
            </p>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80"
              alt="Fresh seasonal vegetables and produce displayed at a neighborhood grocery market"
              className="w-full h-56 sm:h-72 object-cover"
              loading="lazy"
            />
            <figcaption className="p-3 text-xs text-[#5E6B82] bg-[#F8FAFC] border-t border-[#E2E8F0]">
              Exploring local food markets and supermarkets lets travelers select fresh seasonal produce for simple homemade vacation meals.
            </figcaption>
          </figure>
        </section>

        {/* Section 9: Kitchen Etiquette and Respecting Your Host */}
        <section id="kitchen-etiquette" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <AlertCircle className="w-4 h-4" />
            <span>Responsible Guest Guidelines</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Kitchen Etiquette and Respecting Your Host
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Having access to a kitchen in an Airbnb or holiday apartment is a shared responsibility rather than unlimited permission. Respectful guest habits protect the property, maintain good relations with neighbors, and uphold smooth hospitality for future travelers:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Follow Published House Rules</strong>
                <span>Respect any quiet-hour limits, guest-count rules, or cooking restrictions stated by the host in the listing.</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Use Only Provided Facilities</strong>
                <span>Cook strictly with appliances designated for guest use and never bring unauthorized hot plates or open-flame devices.</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Avoid Prohibited Cooking Methods</strong>
                <span>Some apartments restrict deep frying, strong-smoke grilling, or using balconies for cooking due to fire alarms and ventilation rules.</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Keep the Kitchen Reasonably Clean</strong>
                <span>Wash dishes, wipe stovetop spills promptly, avoid leaving greasy pans soaking overnight, and turn off extractor fans and burners.</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Dispose of Food Waste Properly</strong>
                <span>Follow local recycling and trash sorting guidelines, empty perishable leftovers before checkout, and never pour cooking oil down drains.</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Be Considerate of Neighbors</strong>
                <span>Keep range hoods running while cooking aromatic dishes and avoid clattering pots or running blenders late at night in apartment buildings.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 10: Suggested Meal Plan for a Three-Day Stay */}
        <section id="meal-plan" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <CalendarDays className="w-4 h-4" />
            <span>Flexible Stay Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Suggested Meal Plan for a Three-Day Apartment Stay
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            Use this flexible three-day structure as a starting point when planning groceries for a family apartment or couples’ city break. Adjust quantities and dining-out evenings around your sightseeing schedule:
          </p>

          <div className="space-y-4 pt-1">
            {threeDayPlan.map((plan) => (
              <div
                key={plan.day}
                className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-2xs space-y-3"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#071B49] border-b border-[#F1F5F9] pb-2">
                  {plan.day}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                  <div className="bg-[#F8FAFC] p-3.5 rounded-xl border border-[#E2E8F0]">
                    <div className="font-bold text-[#0969E8] uppercase text-[11px] mb-1">
                      Breakfast
                    </div>
                    <p className="text-[#334155] leading-relaxed">{plan.breakfast}</p>
                  </div>
                  <div className="bg-[#F8FAFC] p-3.5 rounded-xl border border-[#E2E8F0]">
                    <div className="font-bold text-[#0969E8] uppercase text-[11px] mb-1">
                      Lunch
                    </div>
                    <p className="text-[#334155] leading-relaxed">{plan.lunch}</p>
                  </div>
                  <div className="bg-[#F8FAFC] p-3.5 rounded-xl border border-[#E2E8F0]">
                    <div className="font-bold text-[#0969E8] uppercase text-[11px] mb-1">
                      Dinner
                    </div>
                    <p className="text-[#334155] leading-relaxed">{plan.dinner}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 11: Practical Tips for Families and Muslim Travelers */}
        <section id="families-muslim-tips" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Users className="w-4 h-4" />
            <span>Family & Halal Travel Habits</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Practical Tips for Families and Muslim Travelers
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Thoughtful preparation before departure makes vacation apartment meals run smoothly, especially for multi-generational family trips or journeys with young children:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Plan First-Night Basics Ahead
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Flights frequently land late in the evening when neighborhood stores are closed. Pack shelf-stable snacks—such as dates, crackers, nuts, and tea bags—so children and seniors have something nourishing right after check-in.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Carry Halal-Friendly Day Snacks
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Pack fruit, sandwiches, or verified packaged snacks in a small daypack before leaving the apartment so you never feel forced into questionable quick-stop meals during busy excursions.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Verify Kitchen Facilities & Cookware
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Confirm ahead whether your rental provides clean separate pots, pans, and knives suited to your family’s dietary standards—or bring a compact travel sponge and small prep mat if you prefer extra peace of mind.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Mix Home Cooking with Local Discovery
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Preparing breakfast and half of your dinners inside the apartment leaves plenty of freedom to enjoy memorable halal bakeries, seafood grills, or local specialties when you explore town.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 12: Frequently Asked Questions */}
        <section id="faq" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <HelpCircle className="w-4 h-4" />
            <span>Common Traveler Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Frequently Asked Questions About Cooking in Vacation Rentals
          </h2>

          <div className="space-y-3 pt-2">
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-[#071B49] text-sm sm:text-base hover:text-[#0969E8] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0969E8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-[#334155] leading-relaxed border-t border-[#E2E8F0] pt-3 bg-[#F8FAFC]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 13: Conclusion & Related Resources */}
        <section id="conclusion" className="space-y-6 pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#071B49] via-[#09357A] to-[#0969E8] text-white space-y-4 shadow-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85 bg-white/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
              <span>Enjoy Both Local Dining and Home Comfort</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Make Every Destination Feel a Little Closer to Home
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
              Travel is richer when you have the freedom to taste local specialties outdoors and still unwind over a warm, familiar homemade dinner when suitable kitchen facilities are available. Confirm your rental amenities early, shop thoughtfully at local markets, respect your host’s house rules, and keep recipe inspiration handy through{' '}
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white underline decoration-[#FFB800] underline-offset-4 hover:text-[#93C5FD]"
              >
                Noakhali Kitchen
              </a>
              —a separate recipe resource for Bengali and home-style dishes wherever your travels lead.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-[#071B49] hover:bg-[#F0F7FF] transition-colors shadow-sm"
              >
                <span>Visit Noakhali Kitchen</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0969E8]" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('hotels')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 text-white hover:bg-white/25 border border-white/20 transition-colors cursor-pointer"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Compare Hotels & Apartments</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('food')}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 text-white hover:bg-white/25 border border-white/20 transition-colors cursor-pointer"
              >
                Halal Food & Travel Guide
              </button>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 text-white hover:bg-white/25 border border-white/20 transition-colors cursor-pointer"
              >
                Browse All Blog Guides
              </button>
            </div>
          </div>

          {/* Related Articles */}
          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-bold text-[#071B49] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#0969E8]" />
              <span>Related Travel DuurDesh Guides</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => onNavigate('blog/travel-guides/london-travel-guide')}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0969E8] text-left transition-colors cursor-pointer group shadow-2xs"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0969E8] mb-1">
                  Travel Guides
                </div>
                <div className="text-sm font-bold text-[#071B49] group-hover:text-[#0969E8] transition-colors line-clamp-2">
                  London Travel Guide: Best Places to Visit and How to Plan Your Trip
                </div>
                <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>19 min read</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#0969E8]" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('blog/travel-guides/singapore-travel-guide')}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0969E8] text-left transition-colors cursor-pointer group shadow-2xs"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0969E8] mb-1">
                  Travel Guides
                </div>
                <div className="text-sm font-bold text-[#071B49] group-hover:text-[#0969E8] transition-colors line-clamp-2">
                  Singapore Travel Guide: Best Places to Visit, Things to Do, and Travel Tips
                </div>
                <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>20 min read</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#0969E8]" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('blog/umrah-travel/what-to-pack-for-umrah')}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0969E8] text-left transition-colors cursor-pointer group shadow-2xs"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0969E8] mb-1">
                  Umrah Travel
                </div>
                <div className="text-sm font-bold text-[#071B49] group-hover:text-[#0969E8] transition-colors line-clamp-2">
                  What to Pack for Umrah: A Practical Packing Checklist
                </div>
                <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>15 min read</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#0969E8]" />
                </div>
              </button>
            </div>
          </div>
        </section>
      </main>
    </article>
  );
};
