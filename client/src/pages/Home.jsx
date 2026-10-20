import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LuxeSearchWidget } from '../components/LuxeSearchWidget';
import { Footer } from '../components/Footer';
import {
  Compass, ArrowRight, MapPin, ChevronDown, Star,
  Globe, Sparkles, ShieldCheck, ArrowUp, Search, X, CheckCircle, BedDouble, Hotel, Palmtree,
  Award, Lock, Crown, Clock, ArrowUpRight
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
    frameCount: 60,
    frameDir: '/frames/maldives',
    bg: '/frames/maldives/frame_01.jpg',
  },
  {
    id: 'switzerland',
    slug: 'switzerland',
    name: 'Switzerland',
    tagline: 'Alpine Majesty & St. Moritz Glacier Peaks',
    coords: '46.8182° N, 8.2275° E',
    vibe: 'Swiss Alps • 3,883m Matterhorn Glacier',
    tint: 'rgba(217, 119, 6, 0.09)',
    frameCount: 60,
    frameDir: '/frames/switzerland',
    bg: '/frames/switzerland/frame_01.jpg',
  },
  {
    id: 'dubai',
    slug: 'dubai',
    name: 'Dubai',
    tagline: 'Futuristic Miracles, Golden Sand Dunes & Ultra-Luxury',
    coords: '25.2048° N, 55.2708° E',
    vibe: 'Arabian Gulf • Burj Khalifa Skyline',
    tint: 'rgba(245, 158, 11, 0.10)',
    frameCount: 60,
    frameDir: '/frames/dubai',
    bg: '/frames/dubai/frame_01.jpg',
  },
  {
    id: 'tokyo',
    slug: 'tokyo',
    name: 'Tokyo',
    tagline: 'Neon Metropolises & Imperial Shrines',
    coords: '35.6762° N, 139.6503° E',
    vibe: 'Shinjuku Twilight • Mount Fuji Horizon',
    tint: 'rgba(236, 72, 153, 0.10)',
    frameCount: 60,
    frameDir: '/frames/tokyo',
    bg: '/frames/tokyo/frame_01.jpg',
  },
  {
    id: 'amalfi',
    slug: 'amalfi',
    name: 'Amalfi Coast',
    tagline: 'Sun-Drenched Terraces & Italian Riviera Glamour',
    coords: '40.6340° N, 14.6027° E',
    vibe: 'Tyrrhenian Sea • Positano Cliffside Villas',
    tint: 'rgba(251, 146, 60, 0.09)',
    frameCount: 60,
    frameDir: '/frames/amalfi',
    bg: '/frames/amalfi/frame_01.jpg',
  },
  {
    id: 'kashmir',
    slug: 'kashmir',
    name: 'Kashmir',
    tagline: 'Paradise on Earth, Alpine Meadows & Houseboats',
    coords: '34.0837° N, 74.7973° E',
    vibe: 'Himalayan Crown • Serene Dal Lake Shikaras',
    tint: 'rgba(16, 185, 129, 0.09)',
    frameCount: 60,
    frameDir: '/frames/kashmir',
    bg: '/frames/kashmir/frame_01.jpg',
  },
  {
    id: 'ladakh',
    slug: 'ladakh',
    name: 'Ladakh',
    tagline: 'Rugged Moonscapes, Cold Deserts & Starlit Skies',
    coords: '34.1526° N, 77.5771° E',
    vibe: 'High-Altitude Pass • Pangong Tso & Monasteries',
    tint: 'rgba(59, 130, 246, 0.09)',
    frameCount: 60,
    frameDir: '/frames/ladakh',
    bg: '/frames/ladakh/frame_01.jpg',
  },
  {
    id: 'jaipur',
    slug: 'jaipur',
    name: 'Jaipur',
    tagline: 'Royal Rajputana Splendor & Heritage Forts',
    coords: '26.9124° N, 75.7873° E',
    vibe: 'Pink City • Hawa Mahal & Amber Palace',
    tint: 'rgba(239, 68, 68, 0.09)',
    frameCount: 60,
    frameDir: '/frames/jaipur',
    bg: '/frames/jaipur/frame_01.jpg',
  },
  {
    id: 'iceland',
    slug: 'iceland',
    name: 'Iceland',
    tagline: 'Land of Fire & Ice, Auroras & Glacial Waterfalls',
    coords: '64.9631° N, 19.0208° W',
    vibe: 'Northern Lights • Geothermal Sanctuaries',
    tint: 'rgba(6, 182, 212, 0.10)',
    frameCount: 60,
    frameDir: '/frames/iceland',
    bg: '/frames/iceland/frame_01.jpg',
  },
  {
    id: 'santorini',
    slug: 'santorini',
    name: 'Santorini',
    tagline: 'Cobalt Domes, Whitewashed Cliffs & Aegean Breeze',
    coords: '36.3932° N, 25.4615° E',
    vibe: 'Cyclades Archipelago • Oia Sunset Caldera',
    tint: 'rgba(14, 165, 233, 0.10)',
    frameCount: 60,
    frameDir: '/frames/santorini',
    bg: '/frames/santorini/frame_01.jpg',
  },
  {
    id: 'newyork',
    slug: 'newyork',
    name: 'New York City',
    tagline: 'The Global Epicenter of Ambition & High Culture',
    coords: '40.7128° N, 74.0060° W',
    vibe: 'Manhattan Skyline • Central Park & 5th Avenue',
    tint: 'rgba(168, 85, 247, 0.09)',
    frameCount: 60,
    frameDir: '/frames/newyork',
    bg: '/frames/newyork/frame_01.jpg',
  },
];

const allFeaturedDestinations = [
  { name: 'Maldives', slug: 'maldives' },
  { name: 'Switzerland', slug: 'switzerland' },
  { name: 'Dubai', slug: 'dubai' },
  { name: 'Tokyo', slug: 'tokyo' },
  { name: 'Amalfi Coast', slug: 'amalfi' },
  { name: 'Kashmir', slug: 'kashmir' },
  { name: 'Ladakh', slug: 'ladakh' },
  { name: 'Jaipur', slug: 'jaipur' },
  { name: 'Iceland', slug: 'iceland' },
  { name: 'Santorini', slug: 'santorini' },
  { name: 'New York City', slug: 'newyork' },
];

export const Home = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imageCacheRef = useRef(new Map());
  const [imagesReady, setImagesReady] = useState(false);
  const navigate = useNavigate();
  const { openAuthModal } = useAuth();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [searchModalOpen, setSearchModalOpen] = useState(false);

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

  // 2. Progressive Frame Preloading Strategy (Instant opening view + background buffering)
  useEffect(() => {
    let isMounted = true;

  // Helper: buffer frames for a specific destination stage on demand
  const preloadStageFrames = useCallback((stageIndex) => {
    const stage = scrollStages[stageIndex];
    if (!stage) return;
    for (let f = 1; f <= stage.frameCount; f++) {
      const numStr = String(f).padStart(2, '0');
      const key = `${stage.id}_${f - 1}`;
      if (!imageCacheRef.current.has(key)) {
        const img = new Image();
        img.src = `${stage.frameDir}/frame_${numStr}.jpg`;
        imageCacheRef.current.set(key, img);
      }
    }
  }, []);

  // 2. High-Performance Proximity Frame Preloading (Drop from 660 eager frames down to active + next stage)
  useEffect(() => {
    let isMounted = true;

    // Opening hero view: preload stage 0 & stage 1 only
    preloadStageFrames(0);
    preloadStageFrames(1);

    // Initial check for stage 0 first frame readiness
    const firstImg = imageCacheRef.current.get(`${scrollStages[0].id}_0`);
    if (firstImg) {
      if (firstImg.complete) {
        setImagesReady(true);
      } else {
        firstImg.onload = () => {
          if (isMounted) setImagesReady(true);
        };
      }
    }

    return () => {
      isMounted = false;
    };
  }, [preloadStageFrames]);

  // Dynamically warm up next stage as user scrolls through the 11 sanctuaries
  useEffect(() => {
    preloadStageFrames(activeStageIndex);
    if (activeStageIndex + 1 < scrollStages.length) {
      preloadStageFrames(activeStageIndex + 1);
    }
  }, [activeStageIndex, preloadStageFrames]);

    return () => {
      isMounted = false;
    };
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

  // 4. Stage Calculation across all 11 Signature Destinations
  const numStages = scrollStages.length;
  const stageSpan = 1.0 / numStages;

  const activeStageIndex = Math.min(
    numStages - 1,
    Math.floor(scrollProgress / stageSpan)
  );
  const currentStage = scrollStages[activeStageIndex];

  // Fraction within current stage: 0.0 to 1.0
  const stageStart = activeStageIndex * stageSpan;
  const stageFraction = Math.min(1, Math.max(0, (scrollProgress - stageStart) / stageSpan));

  // 5. Hardware-Accelerated Canvas Live Video Scrubbing & Cross-Dissolve
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animId;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      const cw = canvas.width;
      const ch = canvas.height;

      const stage = scrollStages[activeStageIndex];
      if (!stage) return;

      // Calculate frame index: 0 to (frameCount - 1)
      const frameIndex = Math.min(
        stage.frameCount - 1,
        Math.max(0, Math.floor(stageFraction * (stage.frameCount - 1)))
      );

      // Helper to render image cover (preserving aspect ratio)
      const drawCover = (img, alpha = 1) => {
        if (!img || !img.complete || img.naturalWidth === 0) return false;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.max(cw / iw, ch / ih);
        const nw = iw * scale;
        const nh = ih * scale;
        const ox = (cw - nw) / 2;
        const oy = (ch - nh) / 2;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.drawImage(img, ox, oy, nw, nh);
        ctx.restore();
        return true;
      };

      // Retrieve primary frame image with progressive fallback
      let img = imageCacheRef.current.get(`${stage.id}_${frameIndex}`);
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset <= 12; offset++) {
          const fallback = imageCacheRef.current.get(`${stage.id}_${Math.max(0, frameIndex - offset)}`);
          if (fallback && fallback.complete && fallback.naturalWidth > 0) {
            img = fallback;
            break;
          }
        }
        if (!img || !img.complete || img.naturalWidth === 0) {
          img = imageCacheRef.current.get(`${stage.id}_0`);
        }
      }

      // Smooth transition to next sanctuary near the end of stage (0.80 to 1.0)
      const transitionThreshold = 0.80;
      const hasNext = activeStageIndex < numStages - 1;

      if (hasNext && stageFraction > transitionThreshold) {
        // Draw current destination live frame
        drawCover(img, 1);

        // Blend next destination's opening frame with cinematic dissolve
        const nextStage = scrollStages[activeStageIndex + 1];
        const nextImg = imageCacheRef.current.get(`${nextStage.id}_0`);
        const blend = (stageFraction - transitionThreshold) / (1 - transitionThreshold);
        drawCover(nextImg, blend);
      } else {
        drawCover(img, 1);
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [scrollProgress, activeStageIndex, stageFraction, numStages, imagesReady]);

  // Navigation shortcuts
  const scrollToStage = (stageIdx) => {
    if (!containerRef.current) return;
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetP = stageIdx * stageSpan + stageSpan * 0.3;
    window.scrollTo({ top: targetP * totalScrollable, behavior: 'smooth' });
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
        className="relative h-[1100vh] w-full bg-warm-950 select-none overflow-x-clip"
      >
        {/* Sticky Fullscreen 3D Viewport with Warm Ambient Lighting */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-0 pb-6 px-4 sm:px-8 overflow-hidden z-10">

          {/* =========================================================================
              LIVE VIDEO CANVAS ENGINE (Hardware-Accelerated Frame Scroller)
              ========================================================================= */}
          <div
            className="absolute inset-0 transition-transform duration-75 ease-out will-change-transform"
            style={{
              transform: `scale(1.02) translate3d(${mouseOffset.x * 0.2}px, ${mouseOffset.y * 0.2}px, 0)`,
            }}
          >
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: 'none',
              }}
            />

            {/* Destination Atmospheric Tint */}
            <div
              className="absolute inset-0 transition-colors duration-700 pointer-events-none"
              style={{ backgroundColor: currentStage ? currentStage.tint : 'transparent' }}
            />
          </div>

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
          <div className="relative z-20 w-full flex items-center justify-between pointer-events-auto pt-[86px] sm:pt-[90px]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/35 border border-white/15 text-amber-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-xl shadow-xl shadow-black/30">
              <Compass className="w-3.5 h-3.5 text-gold animate-spin" style={{ animationDuration: '20s' }} />
              <span>Sanctuary {String(activeStageIndex + 1).padStart(2, '0')} of {numStages}</span>
              <span className="text-amber-500/50">•</span>
              <span className="text-amber-100 font-medium hidden sm:inline">{currentStage ? currentStage.name : ''}</span>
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

          {/* =========================================================================
              ORGANIC SMOKY MIST LAYER & CURVED KINETIC TYPOGRAPHY HERO
              Full-bleed seamless fade (zero hard lines) + dynamic-spaced curved typography
              ========================================================================= */}
          {/* 1. Seamless Organic Smoky Mist Shade (Zero Lines, 100% Atmospheric Fade) */}
          <div
            className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-700"
            style={{
              background: 'linear-gradient(to right, rgba(10,7,5,0.97) 0%, rgba(10,7,5,0.88) 12%, rgba(10,7,5,0.55) 28%, rgba(10,7,5,0.18) 46%, transparent 64%)',
            }}
          />

          {/* 2. Left Content: Editorial Info & Action Buttons (Inside Deep Smoky Core) */}
          {currentStage && (
            <div className="absolute z-30 left-6 sm:left-10 lg:left-14 top-1/2 -translate-y-1/2 max-w-xs sm:max-w-sm pointer-events-auto">
              {/* Coordinates & Location Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-lg backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentStage.coords}</span>
              </div>

              {/* Editorial Tagline */}
              <p className="text-sm sm:text-base text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-stone-200 font-serif leading-relaxed mb-4 drop-shadow">
                {currentStage.tagline}
              </p>

              {/* Vibe / Atmosphere description */}
              <p className="text-xs text-amber-400/80 font-medium tracking-wide mb-6">
                {currentStage.vibe}
              </p>

              {/* Luxury Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 font-sans">
                <button
                  type="button"
                  onClick={() => navigate(`/destinations/${currentStage.slug}`)}
                  className="btn-royal-gold shimmer-sweep px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Sanctuary</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>

                <button
                  type="button"
                  onClick={() => setSearchModalOpen(true)}
                  className="shimmer-sweep px-6 py-3.5 rounded-full bg-warm-900/80 hover:bg-warm-800 text-stone-100 hover:text-amber-200 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-2xl border border-amber-500/35 transition-all cursor-pointer hover:border-amber-400 text-center shadow-lg"
                >
                  Check Stays
                </button>
              </div>
            </div>
          )}

          {/* 3. Curved Kinetic Typography: Guaranteed zero overlap, dynamic spacing */}
          {currentStage && (() => {
            const nameStr = currentStage.name.toUpperCase();
            const letters = nameStr.split('');
            const n = letters.length;
            
            // Dynamic scaling so long destinations (Switzerland, Amalfi Coast, New York City) never collide
            const fontPx = Math.max(24, Math.min(46, Math.floor(460 / n)));
            const stepPx = Math.max(34, Math.min(54, Math.floor(580 / n)));
            
            // Smooth scroll shift Y
            const scrollShiftY = (stageFraction - 0.5) * 140;
            const textOpacity = stageFraction > 0.82 
              ? Math.max(0, 1 - (stageFraction - 0.82) / 0.18) 
              : Math.min(1, stageFraction / 0.10);

            const centerY = 540;
            const startY = centerY - ((n - 1) * stepPx) / 2 - scrollShiftY;
            const arcRadius = 380;
            const bulge = 110;
            const baseX = 420;

            return (
              <div
                className="absolute inset-y-0 left-0 w-full pointer-events-none z-30 transition-opacity duration-300 hidden sm:block"
                style={{ opacity: textOpacity }}
              >
                {/* Upward Scroll Indicator Pill at top of the curve */}
                {(() => {
                  const arrowY = startY - 55;
                  const normY = (arrowY - centerY) / arcRadius;
                  const arrowX = baseX + bulge * Math.max(0, 1 - normY * normY);
                  const arrowAngle = -Math.max(-1, Math.min(1, normY)) * 16;

                  return (
                    <div
                      className="absolute flex flex-col items-center justify-center pointer-events-none transition-transform duration-75 ease-out select-none"
                      style={{
                        left: `${arrowX}px`,
                        top: `${arrowY}px`,
                        transform: `translate(-50%, -50%) rotate(${arrowAngle}deg)`,
                      }}
                    >
                      <span className="text-amber-400 text-lg font-bold leading-none animate-bounce">↑</span>
                      <span className="text-amber-400/80 text-[9px] font-bold tracking-widest uppercase mt-0.5">SCROLL</span>
                    </div>
                  );
                })()}

                {/* Curved Letters hugging the arc with guaranteed zero overlap */}
                {letters.map((char, i) => {
                  if (char === ' ') return null; // Natural breathing space between words
                  const letterY = startY + i * stepPx;
                  const normY = (letterY - centerY) / arcRadius;
                  const clampedNormY = Math.max(-1.1, Math.min(1.1, normY));
                  const letterX = baseX + bulge * Math.max(0, 1 - clampedNormY * clampedNormY);
                  const letterAngle = -clampedNormY * 16; // Tangent angle

                  return (
                    <div
                      key={`${currentStage.id}_${i}`}
                      className="absolute font-serif font-black select-none transition-transform duration-75 ease-out will-change-transform text-center"
                      style={{
                        left: `${letterX}px`,
                        top: `${letterY}px`,
                        transform: `translate(-50%, -50%) rotate(${letterAngle}deg)`,
                        fontSize: `${fontPx}px`,
                        lineHeight: 1,
                        color: '#FFF8E7',
                        textShadow: '0 4px 18px rgba(0,0,0,0.95), 0 0 12px rgba(245,158,11,0.25)',
                      }}
                    >
                      {char}
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {/* =========================================================================
              BOTTOM SECTION: EXPEDITION TIMELINE DOTS & SCROLL PROMPT
              ========================================================================= */}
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
            </div>

            {/* Scroll Navigation Prompt */}
            <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-amber-200/70 font-light animate-bounce">
              <span>Scroll to journey across {numStages} bespoke sanctuaries</span>
              <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
            </div>
          </div>

        </div>
      </div> {/* Closes containerRef (3D Scroll Hero) cleanly */}

      {/* =========================================================================
          TRAVEL100 LUXE EXPERIENCE (Scrollable Portal Content Below 3D Hero)
          ========================================================================= */}
      {/* =========================================================================
          SAFAR LUXURY ODYSSEY — BRAND ARCHITECTURE & CREATOR SPOTLIGHT
          ========================================================================= */}
      <div className="relative z-30 bg-warm-950 text-stone-100 pt-24 pb-0 overflow-hidden font-serif">
        
        {/* Subtle Ambient Gold Hairline & Backlight Glows */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        <div className="absolute top-1/4 -left-48 w-[500px] h-[500px] rounded-full bg-amber-500/8 blur-[160px] pointer-events-none" />
        <div className="absolute top-2/3 -right-48 w-[500px] h-[500px] rounded-full bg-yellow-500/8 blur-[170px] pointer-events-none" />

        {/* 1. BRAND MANIFESTO & PHILOSOPHY */}
        <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-28">
          {/* Atelier Crest Pill */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-warm-900/80 border border-amber-500/35 text-amber-300 text-[11px] font-semibold uppercase tracking-[0.25em] mb-8 backdrop-blur-xl shadow-lg shadow-black/40 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>L’Atelier Du Voyage • Est. 2026</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.15] mb-6 font-cinzel">
            The Art of <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 font-serif">Unhurried Exploration</span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-stone-300 font-light leading-relaxed max-w-3xl mx-auto font-sans">
            SAFAR is an ultra-exclusive travel atelier engineered for discerning wanderers who seek timeless refinement, absolute sanctuary, and rare global horizons. We replace mass-market tourism with hand-curated private villas, bespoke Alpine expeditions, and living visual journeys that transport your spirit before you ever pack your bags.
          </p>

          {/* 4 Golden Stat Counters with Haute Horlogerie Complications */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-14 max-w-4xl mx-auto font-sans">
            {[
              { roman: 'I', num: '13', label: 'Bespoke Sanctuaries', sub: 'Across 4 Continents' },
              { roman: 'II', num: '100%', label: 'Audited 5-Star', sub: 'Private Villas & Chalets' },
              { roman: 'III', num: '₹0', label: 'Platform Fees', sub: 'Direct NPCI Real-Time UPI' },
              { roman: 'IV', num: '24 / 7', label: 'Private Concierge', sub: 'Dedicated Travel Director' },
            ].map((stat, i) => (
              <div
                key={i}
                className="gold-bezel p-5 sm:p-6 rounded-2xl group hover:border-amber-400/60 transition-all duration-300 relative"
              >
                <span className="text-[10px] font-bold text-amber-500/50 uppercase tracking-[0.25em] block mb-1 font-cinzel">
                  {stat.roman}
                </span>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-cinzel mb-1">
                  {stat.num}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white tracking-wide font-serif">
                  {stat.label}
                </div>
                <div className="text-[11px] text-stone-400 font-light mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Gold Ornament Divider */}
        <div className="editorial-divider">
          <span className="text-amber-400/80 text-xs tracking-widest font-serif">✦</span>
        </div>

        {/* 2. CURATED SANCTUARY PREVIEW (Taste of the Collection) */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-amber-500/15 pb-6">
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-[0.25em] block mb-2 font-sans">
                Curated Private Stays
              </span>
              <h3 className="text-2xl sm:text-4xl font-normal text-white font-cinzel tracking-tight">
                Signature Residencies & Retreats
              </h3>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200 tracking-wider uppercase transition-colors font-sans group"
            >
              <span>View All 13 Sanctuaries</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                slug: 'maldives',
                title: 'Velassaru Overwater Haven',
                location: 'South Malé Atoll, Maldives',
                price: '₹85,000',
                rating: '5.0',
                image: '/frames/maldives/frame_01.jpg',
                tag: 'Overwater Villa',
              },
              {
                slug: 'switzerland',
                title: 'Zermatt Alpine Crest Chalet',
                location: 'Matterhorn Range, Switzerland',
                price: '₹1,20,000',
                rating: '5.0',
                image: '/frames/switzerland/frame_01.jpg',
                tag: 'Glacier Chalet',
              },
              {
                slug: 'dubai',
                title: 'Royal Palm Desert Oasis',
                location: 'Palm Jumeirah, Dubai',
                price: '₹95,000',
                rating: '4.9',
                image: '/frames/dubai/frame_01.jpg',
                tag: 'Skyline Penthouse',
              },
              {
                slug: 'amalfi',
                title: 'Positano Cliffside Sanctuary',
                location: 'Amalfi Coast, Italy',
                price: '₹1,10,000',
                rating: '5.0',
                image: '/frames/amalfi/frame_01.jpg',
                tag: 'Cliffside Estate',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate(`/destinations/${item.slug}`)}
                className="gold-bezel shimmer-sweep group relative rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Image Container with Zoom */}
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/20 to-transparent" />
                  
                  {/* Category Tag */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-warm-950/80 border border-amber-500/30 text-[10px] font-semibold text-amber-300 uppercase tracking-wider backdrop-blur-md font-sans">
                    {item.tag}
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-warm-950/80 border border-amber-500/30 text-[11px] font-bold text-amber-300 flex items-center gap-1 backdrop-blur-md font-sans">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-[11px] text-amber-400/90 font-light font-sans mb-1.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                  <h4 className="text-base font-normal text-white group-hover:text-amber-200 transition-colors font-serif leading-snug mb-3">
                    {item.title}
                  </h4>
                  <div className="pt-3 border-t border-amber-500/15 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-sans">From</span>
                      <span className="text-sm font-semibold text-amber-300 font-serif">{item.price}</span>
                      <span className="text-[10px] text-stone-400 font-sans"> / night</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-amber-400 font-semibold group-hover:translate-x-1 transition-transform font-sans">
                      <span>Reserve</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Gold Ornament Divider */}
        <div className="editorial-divider">
          <span className="text-amber-400/80 text-xs tracking-widest font-serif">✦</span>
        </div>

        {/* 3. THE FOUR PILLARS OF DISTINCTION */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-[0.25em] block mb-2 font-sans">
              The Four Pillars of Distinction
            </span>
            <h3 className="text-2xl sm:text-4xl font-normal text-white font-cinzel tracking-tight">
              Crafted For The Modern Connoisseur
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 font-light mt-3 font-sans">
              Every detail is held to the exacting standard of world-class private hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                icon: Hotel,
                title: 'Private Sanctuaries & Villas',
                subtitle: 'Audited 5-Star Accommodations',
                desc: 'Overwater bungalows in Maldives, Alpine chalets in St. Moritz, and cliffside estates in Amalfi. Each audited for privacy and bespoke comfort.',
              },
              {
                num: '02',
                icon: Compass,
                title: '5-Day VIP Master Itineraries',
                subtitle: 'Precision Curated Schedules',
                desc: 'Meticulously crafted private yacht charters, Michelin chef tables, private chauffeurs, and rare local cultural access with zero guesswork.',
              },
              {
                num: '03',
                icon: ShieldCheck,
                title: 'Sovereign Bank Payments',
                subtitle: 'Instant NPCI UPI Verification',
                desc: 'Direct bank-grade 12-digit UTR verification with immediate cryptographic reservation receipts, zero convenience fees, and deposit flexibility.',
              },
              {
                num: '04',
                icon: Globe,
                title: '24/7 Dedicated Concierge',
                subtitle: 'White-Glove Travel Director',
                desc: 'Around-the-clock WhatsApp support for bespoke requests, private jet connections, custom suite upgrades, and 24h risk-free cancellations.',
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="gold-bezel shimmer-sweep p-8 rounded-3xl group relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-normal text-amber-500/50 font-cinzel">
                      {pillar.num}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold text-amber-400/90 uppercase tracking-[0.2em] block mb-1 font-sans">
                    {pillar.subtitle}
                  </span>
                  <h4 className="text-lg font-normal text-white mb-3 font-cinzel leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-stone-300 font-light leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Editorial Gold Ornament Divider */}
        <div className="editorial-divider">
          <span className="text-amber-400/80 text-xs tracking-widest font-serif">✦</span>
        </div>

        {/* 4. CREATOR & ARCHITECT SHOWCASE (Crafted by Atharv .R. Gupta) */}
        <section id="about-architect" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
          <div className="gold-bezel p-8 sm:p-12 lg:p-14 rounded-3xl relative overflow-hidden">
            
            {/* Ambient Background Gold Flare */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12 text-center md:text-left relative z-10">
              
              {/* Creator Crest / Monogram */}
              <div className="shrink-0 relative">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700 p-0.5 shadow-2xl shadow-amber-500/40 flex items-center justify-center">
                  <div className="w-full h-full rounded-[22px] bg-warm-950 flex flex-col items-center justify-center">
                    <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-200 font-cinzel">
                      A
                    </span>
                    <span className="text-[9px] text-amber-400 font-bold tracking-[0.25em] uppercase mt-1 font-sans">
                      ARCHITECT
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-stone-950 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              {/* Bio & Vision */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold uppercase tracking-[0.2em] mb-3 font-sans">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Platform Architect & Lead Engineer</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white font-cinzel leading-tight">
                  Crafted & Engineered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 gold-text-glow font-cinzel">Atharv .R. Gupta</span>
                </h3>

                <p className="text-xs sm:text-sm text-stone-300 font-light mt-4 leading-relaxed font-sans">
                  "Every pixel, frame transition, and secure payment protocol within SAFAR was architected to bring the dignity of haute horlogerie into the digital travel universe. Combining full-stack MERN engineering, 60fps cinematic canvas streaming, and real-time banking verification into an experience as refined as the destinations themselves."
                </p>

                {/* Tech & Craft Badges */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-6 font-sans">
                  {[
                    'Full-Stack MERN Architecture',
                    'Apollo GraphQL Engine',
                    '60fps Live Video Canvas (660 Frames)',
                    'Real-Time NPCI UPI & FamPay Protocol',
                    'Tailwind & Editorial Glassmorphism',
                    '256-Bit SSL Cryptographic Transport',
                  ].map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-[11px] font-medium bg-warm-900/80 border border-amber-500/25 text-amber-200/90 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 mt-6 border-t border-amber-500/15 flex items-center justify-center md:justify-start gap-2 text-xs text-amber-300/80 font-sans">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Verified Independent Architecture & Engineering • Production Grade</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 5. GRAND GATEWAY TO DESTINATIONS & PACKAGES */}
        <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-28">
          <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/35 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-amber-500/10 to-yellow-500/5 pointer-events-none" />
            
            <h3 className="text-2xl sm:text-4xl font-normal text-white uppercase tracking-[0.18em] mb-4 font-cinzel">
              Claim Your Sanctuary
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto mb-8 leading-relaxed font-sans">
              All 13 global destinations, verified 5-star packages, detailed day-by-day itineraries, and real-time NPCI reservations await your inspection.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10 font-sans">
              <button
                type="button"
                onClick={() => navigate('/destinations')}
                className="shimmer-sweep w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 text-sm font-bold flex items-center justify-center gap-2.5 shadow-[0_10px_35px_rgba(245,158,11,0.45)] hover:scale-105 transition-all cursor-pointer"
              >
                <span>Enter Destination Catalog</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/packages')}
                className="shimmer-sweep w-full sm:w-auto px-9 py-4 rounded-full bg-warm-900/90 hover:bg-warm-800 text-amber-200 hover:text-white border border-amber-500/40 hover:border-amber-400 text-sm font-semibold flex items-center justify-center gap-2 backdrop-blur-xl shadow-lg hover:scale-105 transition-all cursor-pointer"
              >
                <span>Browse Tour Packages</span>
              </button>
            </div>
          </div>
        </section>

        {/* Luxury Dark Footer */}
        <Footer />
      </div>
    </div>
  );
};
