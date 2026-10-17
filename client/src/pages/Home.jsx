import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_PACKAGES } from '../apollo/queries';
import { useAuth } from '../context/AuthContext';
import { LuxeSearchWidget } from '../components/LuxeSearchWidget';
import { LuxeOffersSection } from '../components/LuxeOffersSection';
import { PackageCard } from '../components/PackageCard';
import { PackageCardSkeleton } from '../components/SkeletonLoader';
import { Footer } from '../components/Footer';
import {
  Compass, ArrowRight, MapPin, ChevronDown, Star,
  Globe, Sparkles, ShieldCheck, ArrowUp, Search, X, CheckCircle, BedDouble, Hotel, Palmtree
} from 'lucide-react';

const scrollStages = [
  {
    id: 'maldives',
    slug: 'maldives',
    name: 'Maldives',
    tagline: 'Tropical Overwater Sanctuaries & Coral Lagoons',
    coords: '3.2028° N, 73.2207° E',
    vibe: 'Indian Ocean • Coral Atoll Sanctuaries',
    tint: 'rgba(245, 158, 11, 0.08)',
    bg: '/images/destinations/maldives/maldives1.jpg',
  },
  {
    id: 'switzerland',
    slug: 'switzerland',
    name: 'Switzerland',
    tagline: 'Alpine Majesty & St. Moritz Glacier Peaks',
    coords: '46.8182° N, 8.2275° E',
    vibe: 'Swiss Alps • 3,883m Matterhorn Glacier',
    tint: 'rgba(217, 119, 6, 0.09)',
    bg: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'paris',
    slug: 'paris',
    name: 'Paris',
    tagline: 'City of Lights & Haussmann Romance',
    coords: '48.8566° N, 2.3522° E',
    vibe: 'Eiffel View • Haute Gastronomy',
    tint: 'rgba(245, 158, 11, 0.11)',
    bg: '/images/destinations/paris/paris1.jpg',
  },
  {
    id: 'dubai',
    slug: 'dubai',
    name: 'Dubai',
    tagline: 'Futuristic Gold Skyline & Arabian Dunes',
    coords: '25.2048° N, 55.2708° E',
    vibe: 'Burj Khalifa Apex • Arabian Desert',
    tint: 'rgba(234, 179, 8, 0.14)',
    bg: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'tokyo',
    slug: 'tokyo',
    name: 'Tokyo',
    tagline: 'Neon Metropolises & Imperial Shrines',
    coords: '35.6762° N, 139.6503° E',
    vibe: 'Shinjuku Twilight • Mount Fuji Horizon',
    tint: 'rgba(236, 72, 153, 0.10)',
    bg: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'amalfi',
    slug: 'amalfi',
    name: 'Amalfi Coast',
    tagline: 'Cliffside Pastel Villas & Tyrrhenian Azure',
    coords: '40.6340° N, 14.6027° E',
    vibe: 'Positano Cliffs • Mediterranean Sunset',
    tint: 'rgba(245, 158, 11, 0.10)',
    bg: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'bali',
    slug: 'bali',
    name: 'Bali',
    tagline: 'Emerald Rice Terraces & Sacred Water Temples',
    coords: '8.3405° S, 115.0920° E',
    vibe: 'Ubud Sanctuaries • Clifftop Ocean Villas',
    tint: 'rgba(16, 185, 129, 0.09)',
    bg: '/images/destinations/bali/bali1.jpg',
  },
  {
    id: 'kashmir',
    slug: 'kashmir',
    name: 'Kashmir',
    tagline: 'Paradise on Earth, Dal Lake & Snow Glaciers',
    coords: '34.0837° N, 74.7973° E',
    vibe: 'Himalayan Valley • Royal Shikaras',
    tint: 'rgba(217, 119, 6, 0.08)',
    bg: '/images/destinations/kashmir/kashmir1.jpg',
  },
  {
    id: 'jaipur',
    slug: 'jaipur',
    name: 'Jaipur',
    tagline: 'The Pink City, Royal Fortresses & Amber Palaces',
    coords: '26.9124° N, 75.7873° E',
    vibe: 'Amer Fort • Maharaja Heritage',
    tint: 'rgba(249, 115, 22, 0.12)',
    bg: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'ladakh',
    slug: 'ladakh',
    name: 'Ladakh',
    tagline: 'High-Altitude Himalayan Desert & Pangong Tso',
    coords: '34.1526° N, 77.5771° E',
    vibe: 'Roof of the World • Ancient Monasteries',
    tint: 'rgba(59, 130, 246, 0.10)',
    bg: '/images/destinations/ladakh/ladakh1.jpg',
  },
  {
    id: 'iceland',
    slug: 'iceland',
    name: 'Iceland',
    tagline: 'Land of Fire & Ice, Auroras & Glacial Waterfalls',
    coords: '64.9631° N, 19.0208° W',
    vibe: 'Northern Lights • Geothermal Sanctuaries',
    tint: 'rgba(6, 182, 212, 0.10)',
    bg: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'santorini',
    slug: 'santorini',
    name: 'Santorini',
    tagline: 'Cycladic White Villas & Aegean Sunsets',
    coords: '36.3932° N, 25.4615° E',
    vibe: 'Oia Caldera • Cobalt Blue Domes',
    tint: 'rgba(14, 165, 233, 0.11)',
    bg: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'newyork',
    slug: 'newyork',
    name: 'New York City',
    tagline: 'Iconic Manhattan Skylines & Central Park Grandeur',
    coords: '40.7128° N, 74.0060° W',
    vibe: 'Empire State • 5th Avenue & Broadway',
    tint: 'rgba(245, 158, 11, 0.10)',
    bg: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=2000&q=85',
  },
];

const allFeaturedDestinations = [
  { name: 'Maldives', slug: 'maldives' },
  { name: 'Switzerland', slug: 'switzerland' },
  { name: 'Paris', slug: 'paris' },
  { name: 'Dubai', slug: 'dubai' },
  { name: 'Tokyo', slug: 'tokyo' },
  { name: 'Amalfi Coast', slug: 'amalfi' },
  { name: 'Bali', slug: 'bali' },
  { name: 'Kashmir', slug: 'kashmir' },
  { name: 'Ladakh', slug: 'ladakh' },
  { name: 'Jaipur', slug: 'jaipur' },
  { name: 'Iceland', slug: 'iceland' },
  { name: 'Santorini', slug: 'santorini' },
  { name: 'New York City', slug: 'newyork' },
];

export const Home = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const { openAuthModal } = useAuth();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const { data: pkgData, loading: pkgLoading } = useQuery(GET_PACKAGES);
  const featuredPackages = pkgData?.packages?.slice(0, 6) || [];

  // 1. High Performance Reliable Scroll Listener
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }
          const rect = containerRef.current.getBoundingClientRect();
          const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
          if (totalScrollable > 0) {
            const currentScroll = Math.max(0, -rect.top);
            const rawProgress = currentScroll / totalScrollable;
            const clamped = Math.min(1, Math.max(0, rawProgress));
            setScrollProgress(clamped);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // 2. Preload Destination Hero Images
  useEffect(() => {
    scrollStages.forEach((stage) => {
      const img = new Image();
      img.src = stage.bg;
    });
  }, []);

  // 3. Pointer Parallax
  const handleMouseMove = useCallback((e) => {
    if (window.innerWidth < 1024) return;
    const { clientX, clientY } = e;
    const xRatio = (clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (clientY / window.innerHeight - 0.5) * 2;
    setMouseOffset({ x: xRatio * 15, y: yRatio * 15 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouseOffset({ x: 0, y: 0 });
  }, []);

  // 4. Stage Calculation across 13 Destinations
  const climaxThreshold = 0.90;
  const numStages = scrollStages.length;
  const stageSpan = climaxThreshold / numStages;

  const effectiveProgress = Math.min(climaxThreshold, scrollProgress);
  const activeStageIndex = Math.min(
    numStages - 1,
    Math.floor(effectiveProgress / stageSpan)
  );
  const currentStage = scrollStages[activeStageIndex];

  // Fraction within current stage: 0.0 to 1.0
  const stageStart = activeStageIndex * stageSpan;
  const stageFraction = Math.min(1, Math.max(0, (scrollProgress - stageStart) / stageSpan));

  // Climax state
  const isClimax = scrollProgress >= climaxThreshold;
  const climaxProgress = Math.min(1, Math.max(0, (scrollProgress - climaxThreshold) / (1 - climaxThreshold)));

  // Navigation shortcuts
  const scrollToStage = (stageIdx) => {
    if (!containerRef.current) return;
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetP = stageIdx * stageSpan + stageSpan * 0.3;
    window.scrollTo({ top: targetP * totalScrollable, behavior: 'smooth' });
  };

  const scrollToClimax = () => {
    if (!containerRef.current) return;
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: totalScrollable, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-warm-950 relative">
      {/* SAFAR Luxe Search Modal Popup */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-5xl">
            <button
              type="button"
              onClick={() => setSearchModalOpen(false)}
              className="absolute -top-12 right-0 w-9 h-9 rounded-full bg-warm-900 border border-amber-500/40 text-amber-400 flex items-center justify-center hover:bg-amber-500 hover:text-warm-950 transition-colors cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <LuxeSearchWidget onSearch={() => setSearchModalOpen(false)} />
          </div>
        </div>
      )}

      {/* 3D Cinematic Scroll Stage Hero */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-[1350vh] w-full bg-warm-950 select-none overflow-x-clip"
      >
        {/* Sticky Fullscreen 3D Viewport with Warm Ambient Lighting */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-0 pb-6 px-4 sm:px-8 overflow-hidden z-10">

          {/* =========================================================================
              BACKGROUND DESTINATION SCENES (Warm Atmospheric Tint & Crossfades)
              ========================================================================= */}
          {scrollStages.map((stage, idx) => {
            const thisStageStart = idx * stageSpan;
            const thisStageEnd = (idx + 1) * stageSpan;

            let opacity = 0;
            let scale = 1.05;

            if (scrollProgress >= thisStageStart && scrollProgress < thisStageEnd) {
              opacity = 1;
              scale = 1.02 + stageFraction * 0.08;
            } else if (idx === activeStageIndex + 1 && stageFraction > 0.65) {
              const blend = (stageFraction - 0.65) / 0.35;
              opacity = blend;
              scale = 1.10 - blend * 0.08;
            } else if (idx === activeStageIndex - 1 && stageFraction < 0.35) {
              const blend = (0.35 - stageFraction) / 0.35;
              opacity = blend;
              scale = 1.02 + (1 - blend) * 0.08;
            }

            const stageOpacity = isClimax ? Math.max(0, 0.35 - climaxProgress * 0.3) : opacity;
            const stageFilter = isClimax
              ? `blur(${12 + climaxProgress * 10}px) brightness(${0.65 - climaxProgress * 0.3})`
              : 'none';

            return (
              <div
                key={stage.id}
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-300 ease-out will-change-transform"
                style={{
                  backgroundImage: `url('${stage.bg}')`,
                  opacity: stageOpacity,
                  transform: `scale(${scale}) translate3d(${mouseOffset.x * 0.2}px, ${mouseOffset.y * 0.2}px, 0)`,
                  filter: stageFilter,
                }}
              >
                {/* Destination subtle atmosphere color tint */}
                <div
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{ backgroundColor: stage.tint }}
                />
              </div>
            );
          })}

          {/* Warm Ambient Vignette Overlays that keep center panoramic view clear */}
          <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/40 to-warm-950/45 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(10,7,5,0.85)_100%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,158,11,0.08)_0%,transparent_60%)] pointer-events-none" />

          {/* Ambient Shimmer / Golden Embers Particles VFX */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[20%] left-[12%] w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_12px_#F59E0B] animate-ember" style={{ animationDelay: '0s' }} />
            <div className="absolute top-[35%] right-[18%] w-2 h-2 rounded-full bg-gold shadow-[0_0_16px_#F59E0B] animate-ember" style={{ animationDelay: '1.5s' }} />
            <div className="absolute top-[65%] left-[22%] w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_#FCD34D] animate-ember" style={{ animationDelay: '3s' }} />
            <div className="absolute top-[48%] right-[28%] w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_18px_#D97706] animate-ember" style={{ animationDelay: '4.2s' }} />
            <div className="absolute top-[16%] right-[36%] w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_12px_#FDE68A] animate-ember" style={{ animationDelay: '2.1s' }} />
            <div className="absolute top-[72%] right-[14%] w-2 h-2 rounded-full bg-gold shadow-[0_0_14px_#F59E0B] animate-ember" style={{ animationDelay: '5s' }} />
          </div>

          {/* =========================================================================
              TOP SECTION: EXPEDITION STATUS & SEARCH TRIGGER (Unobtrusive)
              ========================================================================= */}
          {!isClimax && (
            <div className="relative z-20 w-full flex items-center justify-between pointer-events-auto pt-[86px] sm:pt-[90px]">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/35 border border-white/15 text-amber-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-xl shadow-xl shadow-black/30">
                <Compass className="w-3.5 h-3.5 text-gold animate-spin" style={{ animationDuration: '20s' }} />
                <span>Sanctuary {String(activeStageIndex + 1).padStart(2, '0')} of {numStages}</span>
                <span className="text-amber-500/50">•</span>
                <span className="text-amber-100 font-medium hidden sm:inline">{currentStage.name}</span>
              </div>

              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/35 hover:bg-amber-500 hover:text-stone-950 border border-white/15 hover:border-amber-400 text-amber-400 font-bold text-xs uppercase tracking-wider backdrop-blur-xl shadow-xl shadow-black/30 transition-all hover:scale-105 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="hidden sm:inline">Search Stays & Flights</span>
                <span className="sm:hidden">Search</span>
              </button>
            </div>
          )}

          {/* =========================================================================
              ALTERNATING FLOATING POP-UP: LEFT ON EVEN, RIGHT ON ODD
              Center is wide open for unobstructed panoramic landscape view!
              ========================================================================= */}
          {!isClimax && currentStage && (
            <div
              key={currentStage.id}
              className={`absolute z-30 bottom-16 sm:bottom-24 max-w-lg pointer-events-auto transition-all ${
                activeStageIndex % 2 === 0
                  ? 'left-4 sm:left-10 lg:left-16 text-left items-start animate-pop-in-left'
                  : 'right-4 sm:right-10 lg:right-16 text-right items-end animate-pop-in-right'
              }`}
            >
              <div className="p-6 sm:p-8 rounded-3xl bg-warm-950/80 backdrop-blur-2xl border border-amber-400/35 shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
                {/* Coordinates & Vibe Pill */}
                <div className={`flex items-center gap-2 mb-3 ${activeStageIndex % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{currentStage.coords}</span>
                    <span className="text-amber-500/50">•</span>
                    <span className="text-stone-200 font-normal">{currentStage.vibe}</span>
                  </div>
                </div>

                {/* Grand Destination Title */}
                <h1 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
                  {currentStage.name}
                </h1>

                {/* Editorial Tagline */}
                <p className="text-xs sm:text-sm text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-100 font-light tracking-wide mt-2 leading-relaxed drop-shadow">
                  {currentStage.tagline}
                </p>

                {/* Action Buttons */}
                <div className={`flex flex-wrap items-center gap-3 mt-6 ${activeStageIndex % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <button
                    type="button"
                    onClick={() => navigate(`/destinations/${currentStage.slug}`)}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/30 transition-transform hover:scale-105 cursor-pointer"
                  >
                    <span>Explore {currentStage.name}</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchModalOpen(true)}
                    className="px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-md border border-white/30 transition-all cursor-pointer hover:border-amber-400/50"
                  >
                    Check Stays & Dates
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              BOTTOM SECTION: EXPEDITION TIMELINE DOTS & SCROLL PROMPT
              ========================================================================= */}
          {!isClimax && (
            <div className="relative z-20 pb-2 text-center pointer-events-auto">
              {/* Interactive Stage Jump Dots */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto px-2">
                {scrollStages.map((st, i) => (
                  <button
                    key={st.id}
                    onClick={() => scrollToStage(i)}
                    title={`Jump to ${st.name}`}
                    aria-label={`Jump to ${st.name}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === activeStageIndex
                        ? 'w-8 sm:w-10 bg-amber-500 shadow-[0_0_16px_#F59E0B]'
                        : 'w-2 bg-warm-800/80 hover:bg-amber-400/60'
                    }`}
                  />
                ))}
                <button
                  onClick={scrollToClimax}
                  title="Jump to Finale Catalog"
                  aria-label="Jump to Finale Catalog"
                  className="w-2 h-2 rounded-full bg-warm-800/80 hover:bg-amber-400 transition-colors cursor-pointer"
                />
              </div>

              {/* Scroll Navigation Prompt */}
              <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-amber-200/70 font-light animate-bounce">
                <span>Scroll to journey across 13 sanctuaries</span>
                <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
              </div>
            </div>
          )}

        {/* =========================================================================
            PHASE 4: GRAND FINALE "EXPLORE DESTINATIONS" PORTAL
            ========================================================================= */}
        {isClimax && (
          <div
            className="relative z-40 max-w-3xl mx-auto px-4 text-center my-auto transition-all duration-500 ease-out will-change-transform"
            style={{
              opacity: climaxProgress,
              transform: `scale(${0.92 + climaxProgress * 0.08}) translate3d(${mouseOffset.x * 0.1}px, ${mouseOffset.y * 0.1}px, 0)`,
            }}
          >
            <div className="p-8 sm:p-12 md:p-14 rounded-3xl bg-warm-950/95 border-2 border-gold/50 shadow-[0_25px_100px_rgba(245,158,11,0.25)] backdrop-blur-3xl">
              {/* Compass Crest Icon */}
              <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/50 flex items-center justify-center text-gold mx-auto mb-6 shadow-2xl">
                <Compass className="w-10 h-10 animate-spin" style={{ animationDuration: '16s' }} />
              </div>

              {/* Accent Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-bold tracking-widest uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Curated Luxury Catalog</span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
                Explore All 15 Destinations
              </h2>

              {/* Description */}
              <p className="text-amber-100/90 text-sm sm:text-base font-light mb-7 leading-relaxed max-w-xl mx-auto">
                Handcrafted global escapes with verified 5-star sanctuaries, 10-photo high-res galleries, 5-day VIP itineraries, and private yachts.
              </p>

              {/* Clickable Destination Quick-Chips */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-xl mx-auto">
                {allFeaturedDestinations.map((d) => (
                  <button
                    key={d.slug}
                    onClick={() => navigate(`/destinations/${d.slug}`)}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-warm-900 border border-warm-700 text-amber-100 hover:text-gold hover:border-gold transition-colors cursor-pointer"
                  >
                    {d.name}
                  </button>
                ))}
              </div>

              {/* Primary Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => navigate('/destinations')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full btn-gold text-sm font-bold flex items-center justify-center gap-2.5 shadow-2xl hover:scale-105 transition-transform cursor-pointer"
                >
                  Enter Destination Catalog <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate('/packages')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full btn-outline-gold text-sm font-semibold flex items-center justify-center gap-2 backdrop-blur-md hover:scale-105 transition-transform cursor-pointer"
                >
                  Browse Tour Packages
                </button>
              </div>

              {/* Trust & Guest Safety Note */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-amber-200/70 uppercase tracking-widest mt-7">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                <span>Free Guest Exploration • Sign in required only for confirmed reservations</span>
              </div>

              {/* Return to Top Shortcut */}
              <button
                onClick={scrollToTop}
                className="mt-6 inline-flex items-center gap-1.5 text-xs text-amber-200/60 hover:text-gold transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to start</span>
              </button>
            </div>
          </div>
        )}

      </div>
      </div> {/* Closes containerRef (3D Scroll Hero) cleanly */}

      {/* =========================================================================
          TRAVEL100 LUXE EXPERIENCE (Scrollable Portal Content Below 3D Hero)
          ========================================================================= */}
      <div className="relative z-30 bg-offwhite-50 text-stone-900 pt-12 border-t border-amber-500/20">
        
        {/* Luxury Search Bar Embedded in Body */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 mb-12">
          <LuxeSearchWidget />
        </div>

        {/* Exclusive Bank & Promo Perks Strip */}
        <LuxeOffersSection />

        {/* Featured 5-Star Tour Packages (TRAVEL100 Luxe Selection) */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7B15B]/15 border border-[#E7B15B]/35 text-[#C58A35] text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C58A35]" /> SAFAR Luxe Curation
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
                Trending 5-Star Luxury Packages & Stays
              </h2>
            </div>
            <Link
              to="/packages"
              className="mt-4 md:mt-0 text-sm font-bold text-[#C58A35] hover:text-[#E7B15B] flex items-center gap-1.5 cursor-pointer"
            >
              <span>View All 15+ Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {pkgLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <PackageCardSkeleton key={n} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </section>

        {/* 4-Pillar Luxury Guarantees */}
        <section className="py-16 bg-[#F8F4EC]/70 border-t border-[#E7B15B]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-[#C58A35] uppercase tracking-widest">
                The SAFAR Luxe Promise
              </span>
              <h2 className="text-3xl font-black text-stone-900 mt-1">
                Why Discerning Travelers Book With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: '100% Verified 5★ Stays',
                  desc: 'Every property is hand-inspected for luxury standards, premium bedding, and world-class hygiene.',
                  icon: ShieldCheck,
                },
                {
                  title: 'Free 24h Cancellation',
                  desc: 'Plans change. Cancel up to 24 hours prior to check-in with zero penalty and instant 100% refund.',
                  icon: CheckCircle,
                },
                {
                  title: 'Book with ₹0 Deposit',
                  desc: 'Reserve your suite today at guaranteed prices. Pay at the hotel check-in desk upon arrival.',
                  icon: Palmtree,
                },
                {
                  title: '24/7 Dedicated Butler',
                  desc: 'Personal WhatsApp concierge for private yacht charters, Michelin reservations, and airport transfers.',
                  icon: Globe,
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-6 rounded-2xl bg-white border border-amber-500/25 hover:border-amber-500 transition-all shadow-[0_4px_20px_rgba(217,119,6,0.06)] hover:shadow-[0_8px_30px_rgba(217,119,6,0.12)]">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-stone-900 mb-1.5">{item.title}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Luxury Footer */}
        <Footer />
      </div>
    </div>
  );
};
