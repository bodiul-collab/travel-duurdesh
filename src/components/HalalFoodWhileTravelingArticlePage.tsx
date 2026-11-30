import React, { useState } from 'react';
import {
  Clock,
  Tag,
  Share2,
  Compass,
  SearchCheck,
  ShieldCheck,
  MessageSquareQuote,
  Globe,
  ShoppingBasket,
  UtensilsCrossed,
  Briefcase,
  BookOpen,
  ExternalLink,
  CalendarDays,
  AlertTriangle,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Sparkles,
  FileText,
  Wrench,
  ChefHat
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs';
import { BlogPost, HALAL_FOOD_TRAVEL_ARTICLE } from '../data/blogData';

interface HalalFoodWhileTravelingArticlePageProps {
  post?: BlogPost;
  onNavigate: (pageId: string) => void;
}

export const HalalFoodWhileTravelingArticlePage: React.FC<
  HalalFoodWhileTravelingArticlePageProps
> = ({ post = HALAL_FOOD_TRAVEL_ARTICLE, onNavigate }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(post.canonicalUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    pageId: string
  ) => {
    e.preventDefault();
    onNavigate(pageId);
  };

  const restaurantQuestions = [
    'Is the meat served here halal-certified?',
    'Which supplier or butcher provides your meat?',
    'Is the entire kitchen halal, or only selected dishes?',
    'Are pork products and alcohol used anywhere in the kitchen?',
    'Are separate utensils, cutting boards, and cooking equipment used?',
    'Can you explain all ingredients, stocks, and sauces in this dish?'
  ];

  const diningPhrases = [
    {
      label: 'Checking full-kitchen status',
      phrase:
        '"Excuse me, I only eat halal food. Is all meat in your kitchen certified halal, or only specific menu items?"'
    },
    {
      label: 'Confirming preparation & cross-contact',
      phrase:
        '"Could you please check whether this dish is cooked with separate utensils, clean oil, and zero alcohol or pork ingredients?"'
    },
    {
      label: 'Verifying seafood or vegetarian sides',
      phrase:
        '"Is this vegetable or seafood dish prepared with meat broth, animal-based cheese enzymes, or cooking wine?"'
    }
  ];

  const threeDayPlan = [
    {
      day: 'Day 1: Arrival & Settling In',
      breakfast:
        'Scrambled eggs with whole-grain toast, fresh banana or berries, and hot tea prepared in your apartment or chosen from verified packaged staples.',
      lunch:
        'Pre-packed travel snacks such as dates and roasted almonds alongside a meal at a restaurant whose current halal certification or supplier details you confirmed beforehand.',
      dinner:
        'Simple home-cooked chicken or chickpea rice bowl using groceries checked for recognized halal labels and verified sauces.'
    },
    {
      day: 'Day 2: Full Sightseeing Day',
      breakfast:
        'Plain yogurt or oatmeal topped with dried fruit, honey, and nuts before leaving your accommodation early.',
      lunch:
        'Grilled halal meal or fresh fish dish at a vetted local spot after asking staff about meat sourcing, cooking oils, and preparation methods.',
      dinner:
        'Light lentil soup and sautéed seasonal vegetables cooked back in the rental kitchen—easy on digestion and quick to clean up.'
    },
    {
      day: 'Day 3: Local Markets & Cozy Home Dinner',
      breakfast:
        'Vegetable omelet with toasted flatbread, fresh sliced tomatoes, and tea or coffee.',
      lunch:
        'Fresh wraps packed in a day bag—using verified halal deli slices or spiced chickpeas, crisp greens, and plain yogurt dressing—plus whole fruit.',
      dinner:
        'Comforting homestyle Bengali curry or spiced vegetable and rice dinner inspired by Noakhali Kitchen, finishing perishable market groceries cleanly.'
    }
  ];

  const commonMistakes = [
    {
      title: 'Assuming every restaurant in a Muslim-majority country is halal',
      detail:
        'International tourist hotels, specialty fusion venues, and imported grocery aisles may still serve non-halal items or alcohol-based dishes. Always check.'
    },
    {
      title: 'Trusting an outdated certificate photo online',
      detail:
        'A years-old certification image on a review page or social profile does not confirm current compliance, current ownership, or ongoing supplier practices.'
    },
    {
      title: 'Assuming vegetarian food is automatically suitable',
      detail:
        'Meatless dishes can still contain wine reductions, animal rennet cheese, gelatin desserts, or broth and frying oil shared with non-halal meats.'
    },
    {
      title: 'Forgetting to check sauces and hidden ingredients',
      detail:
        'Marinades, glazes, soy-sauce blends, salad dressings, and bakery shortenings often contain cooking alcohol or animal-derived additives.'
    },
    {
      title: 'Skipping kitchen checks before booking accommodation',
      detail:
        'Booking a room without verifying whether an Airbnb actually includes a stove, refrigerator, and cooking permission limits your self-catering options.'
    },
    {
      title: 'Leaving food research until the last minute',
      detail:
        'Arriving hungry late at night in an unfamiliar neighborhood makes it harder to find verified eateries or open grocery markets.'
    }
  ];

  const faqItems = [
    {
      question: 'How can I find halal food in another country?',
      answer:
        'Start before departure by checking official halal certification portals where available (such as national or regional Islamic food bodies), browsing neighborhood maps for halal grocers, contacting restaurants directly to verify current meat suppliers, and asking hotel concierges or local Muslim community centers for up-to-date guidance.'
    },
    {
      question: 'How do I check whether a restaurant is halal-certified?',
      answer:
        'Look for a current, unexpired certificate issued by a recognizable halal certification authority, confirm which organization issued it, verify whether the certificate covers the entire kitchen or only selected items, and ask restaurant staff directly if any details appear unclear.'
    },
    {
      question: 'Is vegetarian food always halal?',
      answer:
        'No. While plant-based ingredients are generally permissible on their own, vegetarian restaurant meals may still be cooked with alcohol, animal-derived cheese rennet, gelatin, lard, meat stocks, or shared fryers and grills. Always verify both ingredients and preparation methods.'
    },
    {
      question: 'Can Muslim travelers cook halal meals in Airbnb apartments?',
      answer:
        'Yes, whenever the rental includes kitchen facilities and house rules permit cooking. Confirm appliance availability and cooking policies before booking, shop for verified groceries, wash shared pots and cutting boards thoroughly, and store food safely.'
    },
    {
      question: 'What halal snacks can I take when traveling?',
      answer:
        'Shelf-stable foods such as pitted dates, unsalted nuts, dried fruit, plain rice cakes, oat bars, and sealed packaged snacks with clear ingredient labels travel easily. Always review airline cabin rules and destination customs regulations before packing food internationally.'
    },
    {
      question: 'How can I find Bengali recipes while abroad?',
      answer:
        'You can explore Noakhali Kitchen (https://www.noakhalikitchen.com/), an independent recipe website where travelers can discover Bengali recipes and home-style cooking ideas to prepare comforting meals in a vacation apartment.'
    },
    {
      question: 'What should I do if I cannot find a halal restaurant nearby?',
      answer:
        'Visit a local supermarket to buy fresh fruit, vegetables, eggs, bread, rice, lentils, or verified seafood and dairy staples, check packaged ingredient labels carefully, or book self-catering accommodation where you can cook simple meals yourself.'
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
              { label: 'Halal Food While Traveling' }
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

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] tracking-tight leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[#5E6B82] leading-relaxed">
              {post.metaDescription}
            </p>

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
                    Muslim Travel Food Guide • Practical Dining & Grocery Insights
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

      {/* 3. Hero Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <figure className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#E2E8F0] bg-white">
          <img
            src={post.heroImage.url}
            alt={post.heroImage.alt}
            className="w-full h-64 sm:h-96 object-cover"
          />
          <figcaption className="p-3 sm:p-4 text-xs text-[#5E6B82] bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>{post.heroImage.caption}</span>
            <span className="text-[11px] font-mono text-[#0969E8] shrink-0 font-medium">
              Muslim Travel Food Guide
            </span>
          </figcaption>
        </figure>
      </div>

      {/* 4. Quick Jump Table of Contents */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-[#F0F7FF] rounded-2xl p-5 border border-[#D0E6FF]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8] mb-3">
            <Compass className="w-4 h-4" />
            <span>Inside This Guide</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            <a href="#intro" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • Eating Halal While Exploring
            </a>
            <a href="#research-before" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 1. Research Before Your Trip
            </a>
            <a href="#halal-certification" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 2. Understand Halal Certification
            </a>
            <a href="#questions-to-ask" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 3. Questions to Ask Restaurants
            </a>
            <a href="#destinations" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 4. Different Destinations
            </a>
            <a href="#grocery-shopping" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 5. Halal Grocery Shopping Abroad
            </a>
            <a href="#cooking-airbnb" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 6. Cooking in an Airbnb
            </a>
            <a href="#travel-snacks" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 7. Pack Suitable Travel Snacks
            </a>
            <a href="#noakhali-kitchen" className="text-[#071B49] hover:text-[#0969E8] font-semibold transition-colors">
              • 8. Noakhali Kitchen Recipes
            </a>
            <a href="#meal-plan" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 9. 3-Day Sample Meal Plan
            </a>
            <a href="#common-mistakes" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 10. Common Mistakes to Avoid
            </a>
            <a href="#faq" className="text-[#071B49] hover:text-[#0969E8] font-medium transition-colors">
              • 11. Frequently Asked Questions
            </a>
          </div>
        </div>
      </div>

      {/* 5. Article Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Introduction */}
        <section id="intro" className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <UtensilsCrossed className="w-4 h-4" />
            <span>Introduction</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            Eating Halal While Exploring the World
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Sharing a meal is one of the deepest ways to connect with a new place. Whether you are walking through historic spice markets in Istanbul, sampling street snacks in Kuala Lumpur, or planning a family trip across Europe or North America, food shapes how comfortable and memorable your journey feels. Yet for Muslim travelers, locating dependable <strong>halal food while traveling</strong> often calls for extra preparation before you board the plane.
            </p>
            <p>
              Menus written in unfamiliar languages, regional cooking techniques that quietly include wine or lard, and varying food labeling laws can turn a simple dinner decision into guesswork if you arrive unprepared. Fortunately, finding halal meals overseas does not mean sacrificing culinary curiosity or surviving exclusively on plain snacks. By combining advance restaurant research, careful label reading during grocery shopping, verified dining questions, and occasional self-catering in a holiday apartment—supported by home-style recipe ideas from resources such as{' '}
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40 hover:decoration-[#0969E8]"
              >
                Noakhali Kitchen
              </a>
              —you can enjoy rich food discovery anywhere in the world.
            </p>
          </div>
        </section>

        {/* Section 1: Research Halal Food Before Your Trip */}
        <section id="research-before" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <SearchCheck className="w-4 h-4" />
            <span>Step 1 • Advance Planning</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            1. Research Halal Food Before Your Trip
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Practical <strong>halal travel tips</strong> begin weeks before departure. Waiting until you feel exhausted outside a train station makes it much harder to evaluate unfamiliar kitchens calmly. Instead, build a short shortlist of neighborhoods, certified restaurants, and grocery stores near your lodging:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#334155] pl-1">
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Search for halal-certified restaurants and local directories:</strong> Map out well-reviewed halal eateries near your hotel, transit hubs, and major landmarks you plan to visit.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Identify local halal certification authorities:</strong> Check whether the destination’s tourism board or national Islamic council publishes an official directory of certified kitchens—such as JAKIM in Malaysia or MUIS in Singapore.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Review restaurant websites and current menus:</strong> Look for clear statements on meat sourcing, kitchen scope, and whether alcohol is served alongside food.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Contact restaurants directly ahead of visiting:</strong> A quick email or phone call clarifies whether poultry or beef is fully certified and whether advance reservations are helpful.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Ask hotels and local Muslim communities for suggestions:</strong> Mosque community boards, university Muslim student associations, and front-desk staff often know reliable neighborhood spots.
                </span>
              </li>
            </ul>
            <div className="bg-[#F0F7FF] border-l-4 border-[#0969E8] rounded-r-2xl p-4 sm:p-5 text-xs sm:text-sm text-[#334155]">
              <strong className="text-[#071B49] block mb-1">
                Important Discovery Note
              </strong>
              Search engine listings, crowd-sourced apps, and online reviews are helpful starting points for finding halal food abroad, <strong>but they are not proof of current halal certification</strong>. Ownership, suppliers, and menus change—always confirm status directly with the restaurant or certifying directory.
            </div>
          </div>
        </section>

        {/* Section 2: Understand Halal Certification */}
        <section id="halal-certification" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <ShieldCheck className="w-4 h-4" />
            <span>Step 2 • Verification Standards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            2. Understand Halal Certification Across Borders
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              In food service and packaged retail, halal certification generally means an independent Islamic body has audited a business’s ingredients, meat slaughter compliance, storage, and kitchen procedures to confirm alignment with Islamic dietary principles. However, travelers quickly notice that certification systems vary dramatically from one country to another.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Identify the Certifying Organization
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  A generic "Halal" sticker without an issuer name offers little transparency. Look for a recognized organization you can verify—for example, JAKIM in Malaysia, MUIS in Singapore, HMC in the United Kingdom, or IFANCA in North America.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Check Validity Dates & Scope
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Verify that a displayed certificate is current and matches the restaurant’s address. Sometimes a brand holds certification for packaged retail items while individual dining branches operate differently.
                </p>
              </div>
            </div>
            <p>
              Keep in mind that no single international halal certification logo is universally accepted or enforced everywhere in the world. Some nations regulate halal labeling through central government agencies, whereas others rely on regional Islamic councils, private certifiers, or voluntary supplier disclosures. Understanding who stands behind a logo helps you dine with realistic clarity rather than guesswork.
            </p>
          </div>
        </section>

        {/* Secondary Image 1: Restaurant Dining */}
        <figure className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80"
            alt="Travelers dining at a welcoming neighborhood restaurant table with warm lighting"
            className="w-full h-56 sm:h-72 object-cover"
            loading="lazy"
          />
          <figcaption className="p-3 text-xs text-[#5E6B82] bg-[#F8FAFC] border-t border-[#E2E8F0]">
            Checking restaurant suppliers and preparation methods politely helps travelers navigate halal restaurants overseas with confidence.
          </figcaption>
        </figure>

        {/* Section 3: Questions to Ask Restaurants */}
        <section id="questions-to-ask" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <MessageSquareQuote className="w-4 h-4" />
            <span>Step 3 • Dining Communication</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            3. Questions to Ask Restaurants When Eating Abroad
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              When visiting <strong>halal restaurants overseas</strong>—or checking whether a café or hotel dining room can accommodate you—a few clear, polite questions remove uncertainty quickly:
            </p>

            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E2E8F0] space-y-2.5">
              <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                Six Essential Questions Before Ordering
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#334155]">
                {restaurantQuestions.map((q) => (
                  <li
                    key={q}
                    className="flex items-start gap-2 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]"
                  >
                    <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#071B49]">
                Helpful Phrases You Can Adapt Anywhere
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {diningPhrases.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#F0F7FF] p-4 rounded-xl border border-[#D0E6FF] space-y-1"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0969E8]">
                      {item.label}
                    </div>
                    <p className="text-xs sm:text-sm text-[#071B49] font-medium italic">
                      {item.phrase}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Finding Halal Food in Different Destinations */}
        <section id="destinations" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Globe className="w-4 h-4" />
            <span>Step 4 • Regional Perspectives</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            4. Finding Halal Food in Different Destinations
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Travelers encounter very different culinary landscapes depending on the region. Rather than relying on sweeping assumptions, adapt your research strategy to the destination:
            </p>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Muslim-Majority Countries
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  Local everyday kitchens in cities such as{' '}
                  <a
                    href="/blog/travel-guides/istanbul-travel-guide"
                    onClick={(e) => handleInternalLink(e, 'blog/travel-guides/istanbul-travel-guide')}
                    className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40"
                  >
                    Istanbul
                  </a>{' '}
                  or{' '}
                  <a
                    href="/blog/travel-guides/kuala-lumpur-travel-guide"
                    onClick={(e) => handleInternalLink(e, 'blog/travel-guides/kuala-lumpur-travel-guide')}
                    className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40"
                  >
                    Kuala Lumpur
                  </a>{' '}
                  widely feature halal dining. Still, do not assume every venue in a Muslim-majority destination is automatically halal—international resort hotels, fine-dining lounges, and imported food sections can serve non-halal items or alcohol.
                </p>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  European Cities
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  Major hubs like{' '}
                  <a
                    href="/blog/travel-guides/london-travel-guide"
                    onClick={(e) => handleInternalLink(e, 'blog/travel-guides/london-travel-guide')}
                    className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40"
                  >
                    London
                  </a>
                  , Paris, and Berlin offer vibrant Turkish, South Asian, Middle Eastern, and modern halal restaurants alongside supermarkets carrying labeled halal cuts. Always check whether a restaurant uses separate grills and avoids cooking with wine.
                </p>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  North America
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  Cities across the United States and Canada feature growing halal food scenes, independent certification bodies, and neighborhood halal markets. Because restaurants vary between Muslim-owned halal kitchens and mixed-menu spots, confirm supplier details directly.
                </p>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  East and Southeast Asia
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  Malaysia and{' '}
                  <a
                    href="/blog/travel-guides/singapore-travel-guide"
                    onClick={(e) => handleInternalLink(e, 'blog/travel-guides/singapore-travel-guide')}
                    className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40"
                  >
                    Singapore
                  </a>{' '}
                  provide clear official certification systems and abundant halal dining. Elsewhere in East Asia—such as Japan or South Korea—halal choices exist in major urban districts, though travelers should double-check broths, mirin, and soy-sauce blends carefully.
                </p>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  Destinations Where Halal Restaurants Are Less Common
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  In smaller towns or rural regions with few Muslim residents, dedicated halal restaurants may be rare—though options still exist through regional seafood, vetted vegetarian dishes, fresh markets, and apartment cooking. You can explore additional regional dining context in our{' '}
                  <a
                    href="/food"
                    onClick={(e) => handleInternalLink(e, 'food')}
                    className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40"
                  >
                    Food &amp; Travel Guide
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Halal Grocery Shopping Abroad */}
        <section id="grocery-shopping" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <ShoppingBasket className="w-4 h-4" />
            <span>Step 5 • Supermarket Strategy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            5. Halal Grocery Shopping Abroad
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Learning smart <strong>halal grocery shopping</strong> habits gives you independence in any city. Local supermarkets and neighborhood markets stock everyday ingredients you can inspect directly before buying:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#334155] pl-1">
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Look for recognized local halal certification marks</strong> on packaged chicken, beef, snacks, and international food aisles.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Inspect meat and poultry labels carefully</strong> to verify the certifying body rather than assuming imported packages match your home standards.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Read full ingredient lists</strong> on packaged goods—watch closely for sauces, bouillon stocks, gelatin, animal rennet in cheese, lard in pastries, and flavorings carried in alcohol.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Ask store staff when packaging is unclear</strong>, or use a phone camera translator to read regional language labels accurately.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-4 h-4 text-[#0969E8] shrink-0 mt-0.5" />
                <span>
                  <strong>Stock reliable whole-food staples</strong> such as fresh fruit, seasonal vegetables, eggs, dry lentils, beans, rice, oats, and plain bakery bread.
                </span>
              </li>
            </ul>

            <div className="bg-[#F0F7FF] border-l-4 border-[#0969E8] rounded-r-2xl p-4 sm:p-5 text-xs sm:text-sm text-[#334155]">
              <strong className="text-[#071B49] block mb-1">
                Do Not Assume Vegetarian or Seafood Dishes Are Automatically Halal
              </strong>
              Even when a menu item or packaged meal contains no meat, preparation matters. Vegetarian soups may rely on meat stocks, seafood dishes may be deglazed with cooking wine or mirin, and fries or pastries may be cooked in shared fryers or animal shortening. Always verify both ingredients and cooking methods.
            </div>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80"
              alt="Fresh produce and seasonal vegetables arranged in a local grocery market"
              className="w-full h-56 sm:h-72 object-cover"
              loading="lazy"
            />
            <figcaption className="p-3 text-xs text-[#5E6B82] bg-[#F8FAFC] border-t border-[#E2E8F0]">
              Fresh fruits, vegetables, grains, and carefully checked pantry items make halal grocery shopping abroad simple and dependable.
            </figcaption>
          </figure>
        </section>

        {/* Section 6: Cooking Halal Meals in an Airbnb or Vacation Apartment */}
        <section id="cooking-airbnb" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <ChefHat className="w-4 h-4" />
            <span>Step 6 • Self-Catering Stays</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            6. Cooking Halal Meals in an Airbnb or Vacation Apartment
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Preparing <strong>halal food in Airbnb</strong> rentals and holiday apartments gives Muslim families complete control over their kitchen ingredients, cooking oils, and daily schedule. If you plan to cook during your trip, read our dedicated guide on{' '}
              <a
                href="/blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental"
                onClick={(e) =>
                  handleInternalLink(
                    e,
                    'blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental'
                  )
                }
                className="text-[#0969E8] font-semibold underline decoration-[#0969E8]/40 hover:decoration-[#0969E8]"
              >
                cooking while traveling in an Airbnb or vacation rental
              </a>{' '}
              for a complete pre-booking checklist.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Verify Usable Kitchens &amp; House Rules</strong>
                <span className="text-[#475569]">
                  Confirm before booking that a full kitchen or suitable cooktop is included and review host rules regarding permitted cooking methods.
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Clean Surfaces &amp; Utensils Thoroughly</strong>
                <span className="text-[#475569]">
                  Because rental cookware is shared across guests, wash pots, pans, knives, and cutting boards well with hot soapy water before cooking.
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Shop &amp; Store Food Safely</strong>
                <span className="text-[#475569]">
                  Buy verified groceries sized for your stay, keep raw meats sealed on lower fridge shelves, and refrigerate leftovers promptly.
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-1">
                <strong className="text-[#071B49] block">Keep Breakfasts &amp; Dinners Simple</strong>
                <span className="text-[#475569]">
                  Easy eggs and toast in the morning and one-pot rice, lentil, or vegetable dinners in the evening minimize prep fatigue on sightseeing days.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Pack Suitable Travel Snacks */}
        <section id="travel-snacks" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <Briefcase className="w-4 h-4" />
            <span>Step 7 • Transit Readiness</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            7. Pack Suitable Travel Snacks for Flights and Day Trips
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            <p>
              Long layovers, delayed trains, and late-night check-ins are much easier when you carry nourishing, shelf-stable snacks in your daypack. Practical favorites for <strong>halal meals while traveling</strong> between destinations include pitted dates, roasted nuts, dried fruit, plain oat or granola bars, and sealed savory crackers whose ingredient lists you verified at home.
            </p>
            <p>
              Before packing food internationally, always verify current airline carry-on policies (especially rules covering gels, spreads, and liquids) as well as destination customs and agricultural biosecurity regulations. Many countries strictly prohibit bringing fresh fruit, meat products, seeds, or dairy across international borders unless properly declared or omitted.
            </p>
          </div>
        </section>

        {/* Section 8: PROMOTIONAL SECTION — Noakhali Kitchen */}
        <section
          id="noakhali-kitchen"
          className="rounded-3xl bg-gradient-to-br from-[#071B49] via-[#0A2766] to-[#0969E8] text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-[#4DA3FF]/30 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-[#93C5FD] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#FFB800]" />
              <span>Home-Cooking Inspiration</span>
            </div>
            <span className="text-[11px] text-white/75 font-medium">
              Independent Recipe Website
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
            Bring the Taste of Home to Your Travels
          </h2>

          <p className="text-sm sm:text-base font-semibold text-[#93C5FD]">
            Discover Bengali recipes and home-cooking inspiration with Noakhali Kitchen.
          </p>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            Sometimes, while traveling, you simply miss the comfort of a homemade meal. If you enjoy Bengali cooking or want inspiration for preparing familiar food in your vacation apartment, explore{' '}
            <a
              href="https://www.noakhalikitchen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white underline decoration-[#FFB800] underline-offset-4 hover:text-[#93C5FD] transition-colors"
            >
              Noakhali Kitchen
            </a>
            . Discover recipes and home-style cooking ideas—great when you are searching for comforting <strong>Bengali recipes while traveling</strong>—that can bring a taste of home to your travels.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="https://www.noakhalikitchen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F0F7FF] text-[#071B49] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#0969E8]" />
              <span>Explore Noakhali Kitchen Recipes</span>
              <ExternalLink className="w-4 h-4 text-[#0969E8]" />
            </a>
            <span className="text-xs text-white/75">
              Opens separate recipe website: noakhalikitchen.com
            </span>
          </div>
        </section>

        {/* Section 9: Sample Halal-Friendly Travel Meal Plan */}
        <section id="meal-plan" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <CalendarDays className="w-4 h-4" />
            <span>Step 9 • Flexible Meal Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            9. Sample Halal-Friendly Travel Meal Plan (3 Days)
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            Use this flexible three-day template to balance verified local dining with easy apartment meals. Because food standards vary by destination, always confirm meat suppliers, packaged labels, and kitchen preparation methods rather than assuming any item is certified halal automatically:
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

        {/* Section 10: Common Mistakes to Avoid */}
        <section id="common-mistakes" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <AlertTriangle className="w-4 h-4" />
            <span>Step 10 • Travel Pitfalls</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            10. Common Mistakes to Avoid When Seeking Halal Food Abroad
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            {commonMistakes.map((mistake) => (
              <div
                key={mistake.title}
                className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#071B49]">
                  {mistake.title}
                </h3>
                <p className="text-[#475569] leading-relaxed">{mistake.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 11: Frequently Asked Questions */}
        <section id="faq" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0969E8]">
            <HelpCircle className="w-4 h-4" />
            <span>Step 11 • Traveler FAQs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B49] tracking-tight">
            11. Frequently Asked Questions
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

        {/* Conclusion & Related Internal Resources */}
        <section id="conclusion" className="space-y-6 pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#071B49] via-[#09357A] to-[#0969E8] text-white space-y-4 shadow-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85 bg-white/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
              <span>Travel &amp; Dine with Peace of Mind</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Plan Ahead, Ask Questions, and Enjoy Every Journey
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
              Researching local certification authorities before departure, asking restaurants respectful questions, reading supermarket labels closely, and keeping apartment meal options open lets Muslim travelers explore the world with confidence. Use Travel DuurDesh for destination guides and free trip-planning tools, and keep{' '}
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white underline decoration-[#FFB800] underline-offset-4 hover:text-[#93C5FD]"
              >
                Noakhali Kitchen
              </a>{' '}
              bookmarked whenever you want authentic Bengali recipe inspiration on the road.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://www.noakhalikitchen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-[#071B49] hover:bg-[#F0F7FF] transition-colors shadow-sm"
              >
                <span>Explore Noakhali Kitchen Recipes</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0969E8]" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onNavigate('blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental')
                }
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 text-white hover:bg-white/25 border border-white/20 transition-colors cursor-pointer"
              >
                Airbnb Cooking Guide (Article #11)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 text-white hover:bg-white/25 border border-white/20 transition-colors cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Travel Tools</span>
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

          {/* Related Guides */}
          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-bold text-[#071B49] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#0969E8]" />
              <span>Related Travel DuurDesh Guides</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate('blog/travel-tips/cooking-while-traveling-airbnb-vacation-rental')
                }
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0969E8] text-left transition-colors cursor-pointer group shadow-2xs"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0969E8] mb-1">
                  Travel Tips
                </div>
                <div className="text-sm font-bold text-[#071B49] group-hover:text-[#0969E8] transition-colors line-clamp-2">
                  Cooking While Traveling: How to Make Easy Meals in an Airbnb or Vacation Rental
                </div>
                <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>12 min read</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#0969E8]" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('blog/travel-guides/kuala-lumpur-travel-guide')}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0969E8] text-left transition-colors cursor-pointer group shadow-2xs"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0969E8] mb-1">
                  Travel Guides
                </div>
                <div className="text-sm font-bold text-[#071B49] group-hover:text-[#0969E8] transition-colors line-clamp-2">
                  Kuala Lumpur Travel Guide: Best Places to Visit and How to Plan Your Trip
                </div>
                <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>18 min read</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#0969E8]" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('food')}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0969E8] text-left transition-colors cursor-pointer group shadow-2xs"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0969E8] mb-1">
                  Food &amp; Culture
                </div>
                <div className="text-sm font-bold text-[#071B49] group-hover:text-[#0969E8] transition-colors line-clamp-2">
                  Global Halal Food &amp; Culinary Travel Experiences
                </div>
                <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>Food Hub</span>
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
