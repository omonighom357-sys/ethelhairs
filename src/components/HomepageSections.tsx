import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import {
  BRAND_LOGO_URL,
  buildWhatsAppUrl,
  COLLECTIONS,
  HERO_IMAGE,
  PRODUCTS,
  SAMPLE_REVIEWS,
  STORE_CONFIG,
  UPLOADED_PHOTOS,
} from '../data/catalog';
import { CollectionSlug, Product } from '../types/shop';
import { EthelCrownIcon, EthelLogoMark, ResilientImage } from './BrandMark';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface HomepageSectionsProps {
  onSelectCollection: (slug: CollectionSlug) => void;
  onGoToShop: () => void;
  onViewProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const HomepageSections: React.FC<HomepageSectionsProps> = ({
  onSelectCollection,
  onGoToShop,
  onViewProduct,
  onQuickAdd,
}) => {
  // Subtle hero parallax scroll offset
  const [heroParallaxY, setHeroParallaxY] = useState(0);

  // Interactive Style Finder state (Section E)
  const [finderTexture, setFinderTexture] = useState<string>('All');
  const [finderLength, setFinderLength] = useState<string>('All');
  const [finderStyle, setFinderStyle] = useState<string>('All');
  const [finderOccasion, setFinderOccasion] = useState<string>('All');

  // Review carousel index (Section G)
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY * 0.14, 48);
          setHeroParallaxY(y);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const photographedCollections = COLLECTIONS.filter(
    (c) => Boolean(c.image) && c.slug !== 'other-curly-styles'
  );
  const specialtyCollections = COLLECTIONS.filter(
    (c) => (!c.image || c.slug === 'other-curly-styles') && c.slug !== 'uncategorised'
  );
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);

  const finderResults = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (finderTexture !== 'All' && p.texture !== finderTexture) return false;
      if (finderStyle !== 'All' && p.styleCategory !== finderStyle) return false;
      if (
        finderOccasion !== 'All' &&
        !p.occasions.includes(finderOccasion as Product['occasions'][number])
      ) {
        return false;
      }
      if (finderLength !== 'All') {
        const hasMatch = p.availableLengths.some((len) => {
          if (finderLength === '8–14"') return len >= 8 && len <= 14;
          if (finderLength === '16–20"') return len >= 16 && len <= 20;
          if (finderLength === '22–26"') return len >= 22 && len <= 26;
          if (finderLength === '28–30"') return len >= 28;
          return true;
        });
        if (!hasMatch) return false;
      }
      return true;
    }).slice(0, 3);
  }, [finderTexture, finderLength, finderStyle, finderOccasion]);

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* ====================================================================
          SECTION A: HERO EXPERIENCE — HIGH-VISIBILITY BLENDED PORTRAIT
      ==================================================================== */}
      <section className="relative overflow-hidden bg-[#F7E8EC] min-h-[680px] sm:min-h-[650px] lg:min-h-[720px] flex items-end lg:items-center border-b border-[#B89352]/25">
        {/* Permanent Hero Portrait Background Layer (High Visibility + Subtle Parallax) */}
        <div
          className="absolute inset-0 z-0 will-change-transform"
          style={{ transform: `translate3d(0, ${heroParallaxY}px, 0)` }}
        >
          <img
            src={HERO_IMAGE}
            alt="Ethel Luxury Hair Studio model wearing voluminous 100% human hair curly lace wig"
            referrerPolicy="no-referrer"
            className="animate-ethel-hero-image w-full h-full object-cover object-[70%_12%] sm:object-[74%_16%] lg:object-[78%_18%] opacity-100 scale-[1.03]"
          />

          {/* Mobile scrim: keeps upper portrait crisp and bright while grounding lower text legibility */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#FBF8F5]/95 via-[#FBF8F5]/62 via-45% to-transparent"
          />

          {/* Desktop scrim: left-focused soft blush-champagne transition; right side remains luminous and unwashed */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,rgba(251,248,245,0.88)_0%,rgba(251,248,245,0.68)_33%,rgba(247,232,236,0.18)_54%,rgba(247,232,236,0)_74%)]"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-48 sm:pt-28 pb-12 sm:pb-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 max-w-xl">
              <div
                className="animate-ethel-fade-up inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#8C6D3F] font-semibold mb-4"
                style={{ animationDelay: '120ms' }}
              >
                <EthelCrownIcon className="w-4 h-4 text-[#B89352]" />
                <span>Premium Hair · 100% Human Hair</span>
              </div>

              <h1
                className="animate-ethel-fade-up font-serif text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#26181A] leading-[1.06] tracking-[-0.01em] text-balance"
                style={{ animationDelay: '220ms' }}
              >
                Luxury Wigs That Make You Feel Like A{' '}
                <span className="font-serif italic font-semibold text-[#B89352]">Queen</span>
              </h1>

              <p
                className="animate-ethel-fade-up mt-4 sm:mt-5 text-sm sm:text-lg text-[#3D2B2E] leading-relaxed max-w-lg"
                style={{ animationDelay: '340ms' }}
              >
                Crafted from hand-selected virgin hair to elevate your confidence and make every
                moment unforgettable.
              </p>

              <div
                className="animate-ethel-fade-up mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: '460ms' }}
              >
                <button
                  type="button"
                  onClick={onGoToShop}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full shadow-[0_12px_28px_rgba(143,45,73,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToCollections}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#26181A] bg-white/90 hover:bg-white border border-[#B89352]/50 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <span>Explore Collections</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div
                className="animate-ethel-fade-up mt-8 sm:mt-10 pt-5 border-t border-[#B89352]/30 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
                style={{ animationDelay: '580ms' }}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#26181A]">
                  <ShieldCheck className="w-4 h-4 text-[#B89352] shrink-0" />
                  <span>100% Virgin Hair</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#26181A]">
                  <Sparkles className="w-4 h-4 text-[#B89352] shrink-0" />
                  <span>Glueless &amp; Ready</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#26181A]">
                  <Truck className="w-4 h-4 text-[#B89352] shrink-0" />
                  <span>Nationwide Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Floating Atelier Card */}
            <div
              className="animate-ethel-fade-up lg:col-span-6 flex lg:justify-end"
              style={{ animationDelay: '620ms' }}
            >
              <div className="bg-[#FBF8F5]/92 backdrop-blur-sm border border-[#B89352]/50 rounded-xl px-5 py-3.5 shadow-[0_12px_32px_rgba(38,24,26,0.12)] max-w-xs">
                <div className="flex items-center justify-center gap-2 text-[#B89352] mb-0.5">
                  <EthelCrownIcon className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-[0.22em] font-semibold">
                    Atelier Standard
                  </span>
                </div>
                <p className="font-serif italic text-base sm:text-lg text-[#26181A] text-center">
                  Virgin Hair · Glueless · Ready to Wear
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION B: INTERACTIVE COLLECTIONS CATALOGUE
      ==================================================================== */}
      <section id="collections" className="py-24 sm:py-28 bg-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
              Shop By Collection
            </p>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#26181A] text-balance">
              Find Your Signature <span className="italic text-[#B89352]">Texture</span>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#6B5356] leading-relaxed">
              Explore our curated luxury wig silhouettes — select any texture to browse matching
              studio units and request a quote.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {photographedCollections.map((collection, idx) => (
              <Reveal key={collection.slug} delay={idx * 75} variant="scale-up">
                <article className="group h-full bg-white border border-[#B89352]/20 rounded-2xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_42px_rgba(38,24,26,0.09)] hover:border-[#B89352]/50 flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(collection.slug)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4ECE6] cursor-pointer block"
                    aria-label={`Explore ${collection.name} Collection`}
                  >
                    <ResilientImage
                      src={collection.image}
                      alt={`${collection.name} luxury human hair wig collection`}
                      fallbackTitle={collection.name}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                        collection.imagePosition || 'object-top'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 border border-white/0 group-hover:border-white/25 transition-colors duration-300"
                    />
                  </button>
                  <div className="p-6 sm:p-7 text-center flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-center text-[#B89352] mb-2 transition-transform duration-300 group-hover:scale-110">
                        <EthelCrownIcon className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#26181A]">
                        {collection.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#6B5356] leading-relaxed">
                        {collection.description}
                      </p>
                    </div>
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onSelectCollection(collection.slug)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F2D49] hover:text-[#26181A] transition-colors cursor-pointer min-h-[40px]"
                      >
                        <span>Discover This Style</span>
                        <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Specialty Textures Row (Other Curly Styles, Water Wave, Other Hairstyles) */}
          <Reveal delay={180} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialtyCollections.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => onSelectCollection(col.slug)}
                className="group text-left bg-gradient-to-br from-[#F4ECE6]/80 via-[#FBF8F5] to-[#F7E8EC]/70 border border-[#B89352]/30 hover:border-[#B89352]/65 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(38,24,26,0.06)] cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D3F] font-semibold">
                    Bespoke Collection
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#26181A]">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6B5356] leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2D49]">
                  <span>Explore {col.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          SECTION C: CURATED STUDIO SHOWCASE (PRICE-FREE)
      ==================================================================== */}
      <section className="py-24 sm:py-28 bg-[#F4ECE6]/55 border-y border-[#B89352]/18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
                Curated Best Sellers
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#26181A]">
                Most Coveted Luxury Units
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#6B5356] max-w-xl">
                {STORE_CONFIG.enquiryNotice}
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToShop}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#8F2D49] hover:text-[#26181A] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 80} variant="fade-up">
                <ProductCard
                  product={product}
                  onViewDetails={onViewProduct}
                  onQuickAdd={onQuickAdd}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION D: ASYMMETRIC EDITORIAL STORY — THE ETHEL EXPERIENCE
      ==================================================================== */}
      <section id="about-ethel" className="py-24 sm:py-32 bg-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal variant="slide-left" className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#B89352]/30 aspect-[3/4] shadow-[0_20px_50px_rgba(38,24,26,0.08)]">
                <ResilientImage
                  src={UPLOADED_PHOTOS.deepWaveDisplay}
                  alt="Ethel Couture 26-inch Deep Wave Glueless Lace Front studio craftsmanship"
                  fallbackTitle="The Ethel Experience"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#FBF8F5] border border-[#B89352]/45 rounded-xl px-6 py-4 shadow-[0_14px_34px_rgba(38,24,26,0.1)] max-w-[240px]">
                <p className="font-serif italic text-lg text-[#26181A] leading-snug">
                  &ldquo;Every unit is tailored to wear like your crown.&rdquo;
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#8C6D3F] font-semibold">
                  Ethel Atelier Promise
                </p>
              </div>
            </Reveal>

            <Reveal variant="slide-right" className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
                The Ethel Experience
              </p>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#26181A] leading-[1.12] text-balance">
                Crafted for Women Who Command Every Room With{' '}
                <span className="italic text-[#B89352]">Quiet Grace</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A3538] leading-relaxed max-w-xl">
                Every Ethel wig undergoes meticulous strand selection, gentle cuticle alignment,
                and refined lace customization so you step out feeling effortlessly radiant.
              </p>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    title: 'Quality Craftsmanship',
                    desc: 'Hand-ventilated lace hairlines and double-stitched wefts built for longevity.',
                  },
                  {
                    title: 'Premium Hair Selection',
                    desc: '100% unprocessed human hair strands that preserve natural softness and sheen.',
                  },
                  {
                    title: 'Natural-Looking Finishes',
                    desc: 'Pre-plucked baby hairs and HD lace that melt cleanly across skin tones.',
                  },
                  {
                    title: 'Ready-to-Wear Confidence',
                    desc: 'Customised glueless elastic fitting so your unit arrives ready for immediate wear.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-xl bg-white border border-[#B89352]/20 transition-colors hover:border-[#B89352]/45"
                  >
                    <div className="flex items-center gap-2 text-[#B89352] mb-2">
                      <Check className="w-4 h-4" />
                      <h3 className="font-serif text-xl font-semibold text-[#26181A]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#6B5356] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION E: FIND YOUR PERFECT HAIR (INTERACTIVE DISCOVERY)
      ==================================================================== */}
      <section className="py-24 sm:py-28 bg-[#F4ECE6]/60 border-y border-[#B89352]/18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
              Personalised Discovery
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
              Find Your Perfect Hair
            </h2>
            <p className="mt-2.5 text-sm text-[#6B5356]">
              Choose your texture, length, lace style, and occasion to preview matching units.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-12 bg-white border border-[#B89352]/25 rounded-2xl p-6 sm:p-9 shadow-[0_12px_34px_rgba(38,24,26,0.05)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Texture
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Bone Straight',
                    'Deep Wave',
                    'Body Wave',
                    'Kinky Curly',
                    'Bouncing Curls',
                    'Pixie Curls',
                  ].map((tex) => (
                    <button
                      key={tex}
                      type="button"
                      onClick={() => setFinderTexture(tex)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                        finderTexture === tex
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {tex}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Length
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['All', '8–14"', '16–20"', '22–26"', '28–30"'].map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setFinderLength(len)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                        finderLength === len
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Style &amp; Cap
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Glueless Lace Front',
                    'HD 5x5 Closure',
                    '360 Full Lace',
                    'Ready-to-Wear Pixie',
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setFinderStyle(st)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                        finderStyle === st
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Occasion
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Everyday Elegance',
                    'Bridal & Gala',
                    'Editorial & Photoshoot',
                    'Effortless Travel',
                  ].map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setFinderOccasion(occ)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                        finderOccasion === occ
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#B89352]/20">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <p className="text-sm font-medium text-[#26181A]">
                  Matching Recommendations ({finderResults.length})
                </p>
                {(finderTexture !== 'All' ||
                  finderLength !== 'All' ||
                  finderStyle !== 'All' ||
                  finderOccasion !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setFinderTexture('All');
                      setFinderLength('All');
                      setFinderStyle('All');
                      setFinderOccasion('All');
                    }}
                    className="text-xs font-semibold text-[#8F2D49] hover:underline cursor-pointer"
                  >
                    Reset Selections
                  </button>
                )}
              </div>

              {finderResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                  {finderResults.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={onViewProduct}
                      onQuickAdd={onQuickAdd}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center bg-[#FBF8F5] rounded-xl border border-[#B89352]/20 px-4">
                  <p className="font-serif text-xl font-semibold text-[#26181A]">
                    Bespoke Match Available via Concierge
                  </p>
                  <p className="mt-1.5 text-xs text-[#6B5356] max-w-md mx-auto">
                    Message our styling team on WhatsApp for custom wig tailoring matching that
                    exact combination.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Ethel Luxury Hair Studio, I am looking for a custom wig (${finderTexture}, ${finderLength}, ${finderStyle}, ${finderOccasion}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-full transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Request a Quote</span>
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          SECTION F: WHY CHOOSE ETHEL?
      ==================================================================== */}
      <section className="py-16 sm:py-20 bg-[#8F2D49] text-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Premium Hair Selection',
                text: 'Handpicked 100% human hair with rich volume and lasting curl or straight retention.',
              },
              {
                icon: ShieldCheck,
                title: 'Quality Assurance',
                text: 'Every unit is inspected for fullness, lace clarity, and tangle-free movement.',
              },
              {
                icon: Sparkles,
                title: 'Ready-to-Wear Options',
                text: 'Glueless fittings and natural hairlines prepared for effortless daily styling.',
              },
              {
                icon: Truck,
                title: 'Nationwide Delivery',
                text: 'Reliable dispatch across Nigeria with personal WhatsApp styling support.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90} className="flex flex-col items-start">
                  <div className="w-10 h-10 rounded-full border border-[#D4B475]/50 bg-white/10 flex items-center justify-center text-[#F5E6C8] mb-3.5">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#F7E8EC]/85 leading-relaxed">
                    {item.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION G: CLIENT IMPRESSIONS (SAMPLE PLACEHOLDERS)
      ==================================================================== */}
      <section id="reviews" className="py-24 sm:py-28 bg-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
                Client Impressions
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
                Loved By Confident Queens
              </h2>
              <p className="mt-2 text-xs text-[#6B5356]">
                Sample review placeholders shown below — ready to be replaced with verified client
                testimonials.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx(
                    (prev) => (prev - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
                  )
                }
                className="p-2.5 rounded-full border border-[#B89352]/40 text-[#26181A] hover:bg-[#F4ECE6] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Previous sample review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx((prev) => (prev + 1) % SAMPLE_REVIEWS.length)
                }
                className="p-2.5 rounded-full border border-[#B89352]/40 text-[#26181A] hover:bg-[#F4ECE6] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Next sample review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {SAMPLE_REVIEWS.map((review, idx) => {
              const isHighlighted = idx === activeReviewIdx;
              return (
                <Reveal key={review.id} delay={idx * 90}>
                  <article
                    className={`h-full p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                      isHighlighted
                        ? 'bg-white border-[#B89352]/60 shadow-[0_14px_34px_rgba(38,24,26,0.07)]'
                        : 'bg-white/80 border-[#B89352]/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          className="flex items-center gap-0.5 text-[#B89352]"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: review.rating }).map((_, sIdx) => (
                            <Star key={sIdx} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#8C6D3F] font-semibold">
                          Sample Placeholder
                        </span>
                      </div>

                      <p className="text-sm text-[#4A3538] leading-relaxed italic">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#26181A]/8 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F4ECE6] border border-[#B89352]/35 flex items-center justify-center font-serif text-sm font-semibold text-[#8F2D49] shrink-0">
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#26181A] truncate">
                          {review.reviewerLabel}
                        </p>
                        <p className="text-[11px] text-[#6B5356] truncate">
                          {review.location} · {review.wigPurchased}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION H: LOOKBOOK & STUDIO SHOWCASE GALLERY
      ==================================================================== */}
      <section className="py-24 sm:py-28 bg-[#F4ECE6]/55 border-t border-[#B89352]/18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
                Ethel Style Lookbook
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
                Studio Photography &amp; Styling
              </h2>
            </div>
            <div className="text-xs text-[#6B5356] flex flex-wrap items-center gap-4">
              <span>Instagram: {STORE_CONFIG.socialLinks.instagramLabel}</span>
              <span aria-hidden="true">·</span>
              <span>TikTok: {STORE_CONFIG.socialLinks.tiktokLabel}</span>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                src: UPLOADED_PHOTOS.boneStraightFrontBack,
                title: 'Sleek Bone Straight',
                slug: 'bone-straight' as CollectionSlug,
              },
              {
                src: UPLOADED_PHOTOS.deepWaveLongCurl,
                title: 'Cascading Deep Wave',
                slug: 'deep-wave' as CollectionSlug,
              },
              {
                src: UPLOADED_PHOTOS.bodyWaveGlamour,
                title: 'Glamour Body Wave',
                slug: 'body-wave' as CollectionSlug,
              },
              {
                src: UPLOADED_PHOTOS.kinkyCurlyTight,
                title: 'Tight Kinky Curl',
                slug: 'kinky-curly' as CollectionSlug,
              },
              {
                src: UPLOADED_PHOTOS.bouncingCurlsDisplay,
                title: 'Voluminous Bouncing Curls',
                slug: 'bouncing-curls' as CollectionSlug,
              },
              {
                src: UPLOADED_PHOTOS.pixieCurlsDisplay,
                title: 'Chic Tight Pixie Curls',
                slug: 'pixie-curls' as CollectionSlug,
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => onSelectCollection(item.slug)}
                  className="group relative aspect-[3/4] w-full rounded-xl overflow-hidden border border-[#B89352]/25 cursor-pointer text-left block"
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#26181A]/85 via-[#26181A]/35 to-transparent">
                    <p className="font-serif text-base font-medium text-white">{item.title}</p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#F5E6C8]">
                      Explore Style
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION I: FINAL CALL TO ACTION
      ==================================================================== */}
      <section className="py-24 sm:py-28 bg-[#1A1012] text-[#FBF8F5] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,180,117,0.16)_0%,rgba(143,45,73,0.15)_42%,transparent_75%)]"
        />
        <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="mx-auto w-20 h-20 rounded-full border border-[#D4B475]/55 bg-[#FBF8F5] p-1.5 shadow-[0_0_32px_rgba(212,180,117,0.2)] mb-5 overflow-hidden flex items-center justify-center">
            <img
              src={BRAND_LOGO_URL}
              alt="Ethel Luxury Hair Studio Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white text-balance">
            Discover Your Next Favourite <span className="italic text-[#D4B475]">Crown</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E6D5B8] max-w-xl mx-auto leading-relaxed">
            Browse our full luxury wig boutique or speak directly with our hair concierge for
            personalised length, lace, and pricing enquiries.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onGoToShop}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#1A1012] bg-[#D4B475] hover:bg-[#E4C78D] rounded-full transition-all active:scale-[0.98] cursor-pointer min-h-[46px]"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hello Ethel Luxury Hair Studio, I would like personal styling assistance and a quote for a wig.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white border border-[#D4B475]/50 hover:bg-white/10 rounded-full transition-all active:scale-[0.98] min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* ====================================================================
          SECTION J: COMPLETE FOOTER
      ==================================================================== */}
      <footer id="contact-footer" className="bg-[#140C0E] text-[#E6D5B8] border-t border-[#D4B475]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <EthelLogoMark dark />
              <p className="mt-4 text-xs text-[#C7B3B6] leading-relaxed">
                Ethel Luxury Hair Studio delivers curated 100% human hair wigs crafted for beauty,
                confidence, and effortless sophistication.
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold mb-4">
                Quick Navigation
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGoToShop}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Shop All Wigs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={scrollToCollections}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Collections
                  </button>
                </li>
                <li>
                  <a href="#about-ethel" className="hover:text-white transition-colors">
                    The Ethel Experience
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Client Impressions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold mb-4">
                Shop Categories
              </h3>
              <ul className="space-y-2 text-xs">
                {COLLECTIONS.filter((c) => c.slug !== 'uncategorised').map((col) => (
                  <li key={col.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectCollection(col.slug)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {col.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold mb-4">
                Studio Contact &amp; Enquiries
              </h3>
              <ul className="space-y-3 text-xs">
                <li>
                  <a
                    href={STORE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 text-white hover:text-[#D4B475] transition-colors font-medium tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4B475]" />
                    <span>{STORE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Ethel Luxury Hair Studio, I have an enquiry about your wigs.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#6EE7B7] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Order Concierge on WhatsApp</span>
                  </a>
                </li>
                <li className="text-[#C7B3B6] leading-relaxed pt-1">
                  Nationwide delivery across Nigeria. Orders submitted through checkout generate a
                  structured WhatsApp enquiry for personalised pricing, availability, and dispatch
                  arrangements.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#D4B475]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A89296]">
            <p>© {new Date().getFullYear()} Ethel Luxury Hair Studio. All rights reserved.</p>
            <p>Where Every Woman Wears Her Crown</p>
          </div>
        </div>
      </footer>
    </main>
  );
};
