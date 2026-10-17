import React from 'react';

/**
 * SAFAR Animated Brand Logo System
 * Supports full, compact, dark, light, and static variants.
 * Features an airplane flying along a golden trail with a globe arc and staggered wordmark reveal.
 */
export const SafarLogo = ({
  variant = 'default', // 'default' | 'dark' | 'compact' | 'large' | 'static'
  showSubtitle = true,
  animated = true,
  className = '',
}) => {
  const isDark = variant === 'dark';
  const isCompact = variant === 'compact';
  const isLarge = variant === 'large';
  const isStatic = variant === 'static' || !animated;

  // Color variables according to SAFAR brand identity
  const amberLight = '#E7B15B';
  const amberDeep = '#C58A35';
  const textDark = '#30261F';
  const textColor = isDark ? '#F8F4EC' : textDark;
  const subtextColor = isDark ? 'rgba(231, 177, 91, 0.85)' : 'rgba(48, 38, 31, 0.65)';

  // Dimensions
  const iconSize = isCompact ? 34 : isLarge ? 56 : 42;
  const wordmarkSize = isCompact ? 'text-xl' : isLarge ? 'text-4xl' : 'text-2xl';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Flight & Globe Icon */}
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: iconSize, height: iconSize }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Amber Trail Gradient */}
            <linearGradient id="safarAmberGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={amberDeep} stopOpacity="0.2" />
              <stop offset="60%" stopColor={amberLight} stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFF2D6" stopOpacity="1" />
            </linearGradient>

            {/* Globe Arc Gradient */}
            <linearGradient id="safarGlobeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={amberLight} stopOpacity="0.8" />
              <stop offset="100%" stopColor={amberDeep} stopOpacity="0.3" />
            </linearGradient>

            {/* Plane Shadow Filter */}
            <filter id="safarPlaneGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor={amberDeep} floodOpacity="0.35" />
            </filter>
          </defs>

          {/* Background Ambient Circle / Globe Ring */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="url(#safarGlobeGrad)"
            strokeWidth="2"
            strokeDasharray="4 6"
            className={isStatic ? '' : 'safar-globe-anim'}
            opacity="0.6"
          />

          {/* Orbital Latitude Arc */}
          <path
            d="M 12 56 Q 50 20 88 44"
            stroke={amberLight}
            strokeWidth="1.5"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />

          {/* Flight Trail (Amber Bezier Curve) */}
          <path
            d="M 14 74 C 28 82, 42 78, 54 60 C 66 42, 72 26, 84 18"
            stroke="url(#safarAmberGrad)"
            strokeWidth={isCompact ? '3.5' : '4'}
            strokeLinecap="round"
            className={isStatic ? '' : 'safar-trail-anim'}
          />

          {/* Ambient Amber Sparkle Beacon at Start */}
          <circle
            cx="14"
            cy="74"
            r="3"
            fill={amberLight}
            className={isStatic ? '' : 'animate-ping'}
            style={{ animationDuration: '2.5s' }}
          />

          {/* Airplane Silhouette positioned gracefully at trail crest */}
          <g
            transform="translate(80, 20) rotate(32)"
            filter="url(#safarPlaneGlow)"
            className={isStatic ? '' : 'transition-transform duration-500'}
          >
            {/* Sleek Jet Plane Path */}
            <path
              d="M 0 -10 L 3 -2 L 11 3 L 11 6 L 3 4 L 3 10 L 6 13 L 6 15 L 0 13.5 L -6 15 L -6 13 L -3 10 L -3 4 L -11 6 L -11 3 L -3 -2 Z"
              fill={amberLight}
              stroke={amberDeep}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* SAFAR Wordmark */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-0.5 font-serif font-black tracking-[0.2em] leading-none">
          {['S', 'A', 'F', 'A', 'R'].map((char, index) => (
            <span
              key={index}
              className={`safar-letter ${wordmarkSize} font-bold`}
              style={{
                color: index === 2 ? amberDeep : textColor,
                animationDelay: isStatic ? '0s' : `${0.35 + index * 0.12}s`,
              }}
            >
              {char}
            </span>
          ))}
          {/* Subtle VIP badge */}
          <span
            className={`ml-1.5 px-1.5 py-0.5 rounded text-[8px] font-sans font-bold tracking-widest uppercase border ${
              isDark
                ? 'bg-amber-400/15 text-amber-300 border-amber-400/30'
                : 'bg-[#F8F4EC] text-[#C58A35] border-[#E7B15B]/40'
            }`}
          >
            VIP
          </span>
        </div>

        {showSubtitle && (
          <span
            className={`text-[8px] sm:text-[9px] tracking-[0.25em] uppercase font-sans font-medium mt-1 select-none transition-opacity duration-300 ${
              isCompact ? 'hidden sm:block' : 'block'
            }`}
            style={{ color: subtextColor }}
          >
            Luxury Worldwide Journeys
          </span>
        )}
      </div>
    </div>
  );
};
export default SafarLogo;
