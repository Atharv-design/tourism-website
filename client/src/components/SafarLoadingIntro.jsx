import React, { useState, useEffect } from 'react';
import { SafarLogo } from './SafarLogo';

/**
 * Cinematic First-Visit Fullscreen SAFAR Loading Intro
 * - Session-gated (runs only on first entry per browser session)
 * - 2.2-second elegant duration with smooth fade-out exit
 * - Click-to-skip protection and automatic safety timeout
 * - Respects prefers-reduced-motion
 */
export const SafarLoadingIntro = () => {
  const [visible, setVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // 1. Check if user already saw the intro in this session
    try {
      const hasSeen = sessionStorage.getItem('safar_intro_seen');
      if (hasSeen) {
        return;
      }
    } catch (e) {
      // Storage access disabled or private mode
      return;
    }

    // 2. Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      try {
        sessionStorage.setItem('safar_intro_seen', 'true');
      } catch (e) {}
      return;
    }

    // Activate intro
    setVisible(true);

    // 3. Mark as seen in sessionStorage
    try {
      sessionStorage.setItem('safar_intro_seen', 'true');
    } catch (e) {}

    // 4. Begin smooth fade-out at 2.0 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2000);

    // 5. Unmount intro completely at 2.6 seconds
    const exitTimer = setTimeout(() => {
      setVisible(false);
    }, 2600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  const handleSkip = () => {
    setFadeOut(true);
    setTimeout(() => setVisible(false), 300);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer transition-all duration-700 select-none ${
        fadeOut ? 'opacity-0 pointer-events-none scale-102 filter blur-xs' : 'opacity-100 scale-100'
      }`}
      style={{
        backgroundColor: '#F8F4EC',
        backgroundImage: `
          radial-gradient(circle at 50% 40%, rgba(231, 177, 91, 0.18) 0%, transparent 60%),
          radial-gradient(circle at 80% 80%, rgba(197, 138, 53, 0.12) 0%, transparent 50%),
          radial-gradient(circle at 20% 20%, rgba(248, 244, 236, 1) 0%, #F8F4EC 100%)
        `,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="SAFAR welcome intro"
    >
      {/* Decorative Golden Compass / Constellation Grid in background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[500px] h-[500px] rounded-full border border-[#E7B15B]/30 animate-spin" style={{ animationDuration: '40s' }} />
        <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-[#C58A35]/25" />
      </div>

      {/* Main Animated SAFAR Centerpiece */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Animated Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7B15B]/15 border border-[#E7B15B]/35 text-[#C58A35] text-[11px] font-sans font-bold tracking-widest uppercase shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#E7B15B] animate-ping" />
          <span>VIP Global Sanctuary Portal</span>
        </div>

        {/* Big Animated Logo */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white/80 backdrop-blur-md border border-[#E7B15B]/25 shadow-2xl shadow-[#C58A35]/10">
          <SafarLogo variant="large" animated={true} showSubtitle={true} />
        </div>

        {/* Flight Progress Bar */}
        <div className="w-48 h-1 bg-[#30261F]/10 rounded-full mt-8 overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-[#E7B15B] to-[#C58A35] rounded-full animate-pulse"
            style={{
              width: '100%',
              animation: 'safarTrailDraw 2s ease-out forwards',
            }}
          />
        </div>

        <p className="text-[11px] text-[#30261F]/60 font-sans tracking-widest uppercase mt-4">
          Preparing Curated Escapes • Click to enter
        </p>
      </div>
    </div>
  );
};
export default SafarLoadingIntro;
