import React, { useState, useEffect } from 'react';
import { Compass, Clock, Sun, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

export const TelemetryHUD = ({ destinationName, location, coords }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className="w-full mb-8 font-sans">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        
        {/* Complication 1: Local Sanctuary Time */}
        <div className="hud-pill p-3.5 sm:p-4 rounded-2xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold truncate">
              Local Horology
            </div>
            <div className="text-sm sm:text-base font-bold text-white font-cinzel tracking-wider truncate">
              {formattedTime}
            </div>
          </div>
        </div>

        {/* Complication 2: Sanctuary Coordinates / Location */}
        <div className="hud-pill p-3.5 sm:p-4 rounded-2xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold truncate">
              Global Cartography
            </div>
            <div className="text-xs sm:text-sm font-semibold text-white truncate">
              {coords || location || 'World Sanctuary'}
            </div>
          </div>
        </div>

        {/* Complication 3: Climate & Atmosphere */}
        <div className="hud-pill p-3.5 sm:p-4 rounded-2xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold truncate">
              Atmospheric State
            </div>
            <div className="text-xs sm:text-sm font-semibold text-white truncate">
              Serene • Optimal Season
            </div>
          </div>
        </div>

        {/* Complication 4: Atelier Quality Audit */}
        <div className="hud-pill p-3.5 sm:p-4 rounded-2xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold truncate">
              Atelier Standard
            </div>
            <div className="text-xs sm:text-sm font-semibold text-white truncate">
              100% Audited 5-Star
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
