import React, { useEffect, useState } from 'react';
import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudRain, 
  CloudDrizzle, 
  CloudFog, 
  CloudLightning, 
  Snowflake, 
  Wind, 
  Compass, 
  Calendar, 
  RefreshCw 
} from 'lucide-react';
import { fetchDestinationWeather } from '../services/openMeteo';

const iconMap = {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  Snowflake,
};

export default function DestinationWeather({ latitude, longitude, destinationName }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (latitude == null || longitude == null) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    fetchDestinationWeather(latitude, longitude)
      .then((data) => {
        if (isMounted) {
          if (data) {
            setWeather(data);
          } else {
            setError(true);
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [latitude, longitude]);

  if (loading) {
    return (
      <div className="bg-stone-50/80 border border-stone-200/80 rounded-2xl p-6 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-stone-200 rounded w-32"></div>
          <div className="h-4 bg-stone-200 rounded w-20"></div>
        </div>
        <div className="h-10 bg-stone-200 rounded w-48 mb-6"></div>
        <div className="grid grid-cols-5 gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-stone-200/70 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 text-center text-stone-500 text-sm">
        <Sun className="w-8 h-8 mx-auto text-amber-500/60 mb-2" />
        <p className="font-medium text-stone-700">Weather data temporarily offline for {destinationName || 'this destination'}</p>
        <p className="text-xs text-stone-400 mt-1">Tropical to temperate climate recommended for luxury travel.</p>
      </div>
    );
  }

  const CurrentIcon = iconMap[weather.icon] || Sun;

  return (
    <div className="bg-gradient-to-br from-amber-50/50 via-white to-stone-50 border border-amber-900/10 rounded-2xl p-6 shadow-sm">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/60 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="w-2.5 h-2.5 -ml-4 rounded-full bg-emerald-500"></span>
          <h3 className="font-serif text-lg font-semibold text-stone-900">
            Live Meteorological Conditions
          </h3>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
            Open-Meteo Live
          </span>
        </div>
        <div className="text-xs text-stone-500 flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5 text-stone-400" />
          <span>Updated {weather.lastUpdated} ({weather.timezone})</span>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shadow-inner">
            <CurrentIcon className={`w-9 h-9 ${weather.color || 'text-amber-600'}`} />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-stone-900 tracking-tight font-serif">
                {weather.temperature}°
              </span>
              <span className="text-stone-500 text-lg font-medium">C</span>
            </div>
            <p className="text-sm font-medium text-amber-900/80">{weather.condition}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 border-y md:border-y-0 md:border-x border-stone-200/70 py-3 md:py-0 md:px-6">
          <div className="flex items-center gap-2.5">
            <Wind className="w-5 h-5 text-stone-400" />
            <div>
              <p className="text-xs text-stone-500 uppercase tracking-wider font-medium">Breeze / Wind</p>
              <p className="text-sm font-semibold text-stone-800">{weather.windspeed} km/h</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-stone-400" />
            <div>
              <p className="text-xs text-stone-500 uppercase tracking-wider font-medium">Wind Bearing</p>
              <p className="text-sm font-semibold text-stone-800">{weather.winddirection}°</p>
            </div>
          </div>
        </div>

        <div className="bg-amber-500/5 rounded-xl p-3 border border-amber-500/10">
          <p className="text-xs font-semibold text-amber-900 uppercase tracking-wider mb-1">Traveler Advisory</p>
          <p className="text-xs text-stone-600 leading-relaxed">
            Ideal outdoor excursion and resort leisure climate currently prevailing across {destinationName || 'the region'}.
          </p>
        </div>
      </div>

      {/* 5-Day Forecast Grid */}
      {weather.forecast && weather.forecast.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
            <Calendar className="w-3.5 h-3.5 text-amber-600" />
            <span>5-Day Outlook & Temperatures</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {weather.forecast.map((day, idx) => {
              const DayIcon = iconMap[day.icon] || Sun;
              return (
                <div
                  key={idx}
                  className="bg-white/80 hover:bg-amber-50/50 transition-colors border border-stone-200/60 rounded-xl p-3 text-center flex flex-col items-center justify-between"
                >
                  <span className="text-xs font-bold text-stone-700">{day.dayName}</span>
                  <DayIcon className="w-6 h-6 my-2 text-amber-500" />
                  <div className="text-xs">
                    <span className="font-bold text-stone-900">{day.maxTemp}°</span>
                    <span className="text-stone-400 ml-1">/ {day.minTemp}°</span>
                  </div>
                  {day.precipitation > 0 && (
                    <span className="text-[10px] text-sky-600 font-medium mt-1">
                      💧 {day.precipitation}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Attribution footer */}
      <div className="mt-4 pt-3 border-t border-stone-200/50 flex items-center justify-between text-[11px] text-stone-400">
        <span>Genuinely Open Data • No paid APIs • Non-commercial compliant</span>
        <span>Powered by Open-Meteo CC-BY 4.0</span>
      </div>
    </div>
  );
}
