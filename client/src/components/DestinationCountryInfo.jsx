import React, { useEffect, useState } from 'react';
import { Globe2, Landmark, Coins, Languages, Clock, Users, ShieldCheck } from 'lucide-react';
import { fetchCountryDetails } from '../services/restCountries';

export default function DestinationCountryInfo({ countryName }) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    if (!countryName) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchCountryDetails(countryName)
      .then((data) => {
        if (isMounted) {
          setCountry(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [countryName]);

  if (loading) {
    return (
      <div className="bg-stone-50/80 border border-stone-200/80 rounded-2xl p-6 animate-pulse">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-8 bg-stone-200 rounded"></div>
          <div className="h-6 bg-stone-200 rounded w-48"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-16 bg-stone-200/70 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!country) return null;

  return (
    <div className="bg-gradient-to-br from-amber-50/40 via-white to-stone-50 border border-amber-900/10 rounded-2xl p-6 shadow-sm">
      {/* Country Header with Flag */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/60 pb-5 mb-5">
        <div className="flex items-center gap-3.5">
          {country.flagUrl && (
            <img
              src={country.flagUrl}
              alt={`${country.name} Flag`}
              className="w-11 h-7.5 object-cover rounded shadow-sm border border-stone-200"
              loading="lazy"
            />
          )}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                {country.name}
              </h3>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
                {country.region}
              </span>
            </div>
            <p className="text-xs text-stone-500 font-sans">{country.officialName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-500 bg-stone-100/80 px-3 py-1.5 rounded-xl">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Sovereign State Information Verified</span>
        </div>
      </div>

      {/* Grid of Key Sovereign Details */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Capital */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-stone-400 mb-1">
            <Landmark className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Capital</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
            {country.capital}
          </p>
        </div>

        {/* Currency */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-stone-400 mb-1">
            <Coins className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Currency</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
            {country.currencies?.[0]?.code} ({country.currencies?.[0]?.symbol || ''})
          </p>
          <span className="text-[10px] text-stone-400 truncate">
            {country.currencies?.[0]?.name}
          </span>
        </div>

        {/* Language */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-stone-400 mb-1">
            <Languages className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Languages</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
            {country.languages?.slice(0, 2).join(', ')}
          </p>
          {country.languages?.length > 2 && (
            <span className="text-[10px] text-stone-400">+{country.languages.length - 2} more</span>
          )}
        </div>

        {/* Timezone */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-stone-400 mb-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Time Offset</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
            {country.timezones?.[0] || 'UTC'}
          </p>
          <span className="text-[10px] text-stone-400">Standard Time</span>
        </div>

        {/* Region */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-stone-400 mb-1">
            <Globe2 className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Subregion</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
            {country.subregion || country.region}
          </p>
        </div>

        {/* Population */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-stone-400 mb-1">
            <Users className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Population</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
            {country.population}
          </p>
        </div>
      </div>

      {/* Attribution footer */}
      <div className="mt-4 pt-3 border-t border-stone-200/50 flex items-center justify-between text-[11px] text-stone-400">
        <span>Country metadata queried via REST Countries v5 API</span>
        <span>Includes official flags, ISO currencies & sovereign statistics</span>
      </div>
    </div>
  );
}
