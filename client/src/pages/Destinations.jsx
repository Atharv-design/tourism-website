import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  const [searchParams] = useSearchParams();
  const querySearch = searchParams.get('search') || '';
  const queryCategory = searchParams.get('category') || 'All';

  const { data, loading, error } = useQuery(GET_DESTINATIONS);
  const [searchTerm, setSearchTerm] = useState(querySearch);
  const [selectedCategory, setSelectedCategory] = useState(queryCategory);

  useEffect(() => {
    if (querySearch) setSearchTerm(querySearch);
    if (queryCategory) setSelectedCategory(queryCategory);
  }, [querySearch, queryCategory]);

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
    <div className="pt-28 pb-24 min-h-screen bg-warm-950 text-stone-100 font-serif relative overflow-hidden">
      {/* Ambient Warm Golden Backlight Glows */}
      <div className="absolute top-20 -left-48 w-96 h-96 rounded-full bg-amber-500/8 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 -right-48 w-96 h-96 rounded-full bg-yellow-500/8 blur-[170px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warm-900/80 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-[0.2em] uppercase mb-4 shadow-lg shadow-black/40 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Curated Global Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-normal text-white tracking-tight mb-4 font-serif">
            Explore World <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100">Sanctuaries</span>
          </h1>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto font-sans">
            From crystal overwater pavilions in the Maldives and alpine chalets in St. Moritz to royal desert suites in Dubai — discover pure serenity.
          </p>

          {/* Search Bar */}
          <div className="mt-8 relative max-w-xl mx-auto font-sans">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" />
            <input
              type="text"
              placeholder="Search by destination, country, or vibe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 rounded-full bg-warm-900/90 border border-amber-500/30 text-white placeholder-stone-500 focus:outline-none focus:border-amber-400 transition-colors text-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 font-sans">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-stone-950 font-bold shadow-md shadow-amber-500/25'
                    : 'bg-warm-900/80 text-stone-300 border border-amber-500/20 hover:border-amber-400/50 hover:text-white font-medium'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-amber-500/15 text-sm text-stone-400 font-sans font-light">
          <span>Showing <strong className="text-amber-400 font-semibold">{filteredDestinations.length}</strong> Curated Escapes</span>
          <span className="hidden sm:inline">All 13 destinations verified with 10-photo 4K galleries</span>
        </div>

        {/* Grid Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <DestinationCardSkeleton key={n} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-3xl p-8 max-w-lg mx-auto font-sans">
            Failed to load destinations: {error.message}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations?.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
            {filteredDestinations?.length === 0 && (
              <div className="col-span-full text-center py-20 bg-warm-900/80 rounded-3xl border border-amber-500/20 p-8 shadow-xl font-sans">
                <Compass className="w-12 h-12 text-amber-500/50 mx-auto mb-4" />
                <h3 className="text-lg font-normal text-white mb-2 font-serif">No sanctuaries found</h3>
                <p className="text-sm text-stone-400 mb-4 font-light">
                  We couldn't find any destination matching "{searchTerm}".
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-xs font-bold shadow-md shadow-amber-500/25 cursor-pointer"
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
