import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/**
 * Persistent Navbar SAFAR Logo with 10-Second Recurring Flight Pulse
 * - Highly optimized, accessible, responsive
 * - Automatically pauses when tab is in background or reduced motion is preferred
 * - Clean teardown on unmount
 */
export const SafarNavbarLogo = ({ isDark = false }) => {
  const [pulseCount, setPulseCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const startFlightPulse = () => {
      if (document.hidden) return; // Skip if tab is inactive
      setIsAnimating(true);
      setPulseCount((prev) => prev + 1);

      // Animation duration: 2.4 seconds, then return to stable resting state
      timeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 2400);
    };

    // Recurring interval: trigger every 10 seconds
    intervalRef.current = setInterval(startFlightPulse, 10000);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsAnimating(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 sm:gap-3 group focus:outline-hidden focus:ring-2 focus:ring-[#E7B15B]/50 rounded-2xl p-1 -m-1 transition-transform"
      aria-label="SAFAR — Home"
    >
      {/* Flight Icon Container */}
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center">
        <svg
          key={pulseCount} // Triggers CSS keyframe replay cleanly every 10 seconds
          viewBox="0 0 100 100"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="navAmberGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C58A35" stopOpacity="0.3" />
              <stop offset="70%" stopColor="#E7B15B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFF4DE" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="navGlobeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E7B15B" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#C58A35" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Globe Ring */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="url(#navGlobeGrad)"
            strokeWidth="2.5"
            strokeDasharray="4 6"
            className={isAnimating ? 'safar-globe-anim' : 'opacity-60'}
          />

          {/* Latitude Arch */}
          <path
            d="M 12 56 Q 50 20 88 44"
            stroke="#E7B15B"
            strokeWidth="1.5"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />

          {/* Flight Trail (Amber Bezier) */}
          <path
            d="M 14 74 C 28 82, 42 78, 54 60 C 66 42, 72 26, 84 18"
            stroke="url(#navAmberGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={isAnimating ? 'safar-trail-anim' : ''}
          />

          {/* Amber Beacon at start of trail */}
          <circle
            cx="14"
            cy="74"
            r="3.5"
            fill="#E7B15B"
            className={isAnimating ? 'animate-ping' : 'opacity-80'}
          />

          {/* Airplane Silhouette */}
          <g
            transform="translate(80, 20) rotate(32)"
            className={`transition-transform duration-700 ${
              isAnimating ? 'scale-110 drop-shadow-[0_2px_4px_rgba(197,138,53,0.5)]' : 'group-hover:scale-105'
            }`}
          >
            <path
              d="M 0 -10 L 3 -2 L 11 3 L 11 6 L 3 4 L 3 10 L 6 13 L 6 15 L 0 13.5 L -6 15 L -6 13 L -3 10 L -3 4 L -11 6 L -11 3 L -3 -2 Z"
              fill="#E7B15B"
              stroke="#C58A35"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col justify-center">
        <div className={`flex items-center gap-0.5 font-serif font-black tracking-[0.22em] leading-none ${isDark ? 'text-stone-100' : 'text-[#30261F]'}`}>
          <span className="text-xl sm:text-2xl">S</span>
          <span className="text-xl sm:text-2xl">A</span>
          <span className="text-xl sm:text-2xl text-[#E7B15B]">F</span>
          <span className="text-xl sm:text-2xl">A</span>
          <span className="text-xl sm:text-2xl">R</span>

          <span className={`ml-1.5 px-1.5 py-0.5 rounded text-[8px] font-sans font-bold uppercase tracking-widest hidden sm:inline-block ${
            isDark ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' : 'bg-[#F8F4EC] text-[#C58A35] border border-[#E7B15B]/40'
          }`}>
            VIP
          </span>
        </div>

        <span className={`text-[8px] sm:text-[9px] tracking-[0.25em] uppercase font-sans font-medium hidden sm:block mt-0.5 ${
          isDark ? 'text-stone-300/80' : 'text-[#30261F]/65'
        }`}>
          Luxury Worldwide Escapes
        </span>
      </div>
    </Link>
  );
};
export default SafarNavbarLogo;
