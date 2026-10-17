import React, { useState, useMemo } from 'react';
import { useQuery } from '@apollo/client';
import { GET_DESTINATIONS } from '../apollo/queries';
import { DestinationCard } from '../components/DestinationCard';
import { DestinationCardSkeleton } from '../components/SkeletonLoader';
import { Search, Compass, Sparkles, SlidersHorizontal, X } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Tropical & Beaches',
  'Alpine & Mountains',
  'European Culture',
  'Luxury Desert',
  'Heritage & Palaces'
];

export const Destinations = () => {
  const { data, loading, error } = useQuery(GET_DESTINATIONS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDestinations = useMemo(() => {
    if (!data?.destinations) return [];

    return data.destinations.filter((dest) => {
      const matchesSearch =
        dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.about?.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      if (selectedCategory === 'Tropical & Beaches') {
        return ['maldives', 'goa', 'bali', 'kerala', 'santorini'].some(
          (k) => dest.slug.includes(k) || dest.name.toLowerCase().includes(k)
        );
      }
      if (selectedCategory === 'Alpine & Mountains') {
        return ['switzerland', 'manali', 'kashmir', 'ladakh', 'iceland'].some(
          (k) => dest.slug.includes(k) || dest.name.toLowerCase().includes(k)
        );
      }
      if (selectedCategory === 'European Culture') {
        return ['paris', 'switzerland', 'santorini', 'amalfi', 'amalfi-coast', 'rome', 'london'].some(
          (k) => dest.slug.includes(k) || dest.name.toLowerCase().includes(k)
        );
      }
      if (selectedCategory === 'Luxury Desert') {
        return ['dubai'].some((k) => dest.slug.includes(k));
      }
      if (selectedCategory === 'Heritage & Palaces') {
        return ['jaipur', 'tokyo'].some((k) => dest.slug.includes(k));
      }

      return true;
    });
  }, [data, searchTerm, selectedCategory]);

  return (
    <div className="pt-28 pb-24 min-h-screen bg-offwhite-50 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-bold tracking-wider uppercase mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Curated Global Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-stone-900 tracking-tight mb-4">
            Explore World Sanctuaries
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-normal max-w-2xl mx-auto">
            From the crystal overwater lagoons of the Maldives and the alpine grandeur of St. Moritz to the futuristic dunes of Dubai — immerse yourself in luxury.
          </p>

          {/* Search Bar */}
          <div className="mt-8 relative max-w-xl mx-auto">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-amber-600" />
            <input
              type="text"
              placeholder="Search by destination, country, or vibe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 rounded-full bg-white border border-stone-200 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-500 transition-colors text-sm shadow-md shadow-amber-900/5"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-white font-bold shadow-md shadow-amber-500/25'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-amber-500/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-stone-200 text-sm text-stone-500">
          <span>Showing <strong className="text-amber-700">{filteredDestinations.length}</strong> Curated Escapes</span>
          <span className="hidden sm:inline">All 15 destinations verified with 10-photo galleries</span>
        </div>

        {/* Grid Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <DestinationCardSkeleton key={n} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 text-rose-700 bg-rose-50 border border-rose-200 rounded-3xl p-8 max-w-lg mx-auto">
            Failed to load destinations: {error.message}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations?.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
            {filteredDestinations?.length === 0 && (
              <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-amber-500/20 p-8 shadow-sm">
                <Compass className="w-12 h-12 text-amber-500/50 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-stone-900 mb-2">No sanctuaries found</h3>
                <p className="text-sm text-stone-500 mb-4">
                  We couldn't find any destination matching "{searchTerm}".
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className="px-6 py-2 rounded-full bg-amber-500 text-white text-xs font-bold shadow-md shadow-amber-500/25 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
