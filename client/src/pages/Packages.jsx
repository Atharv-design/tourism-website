import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_PACKAGES, GET_DESTINATIONS } from '../apollo/queries';
import { PackageCard } from '../components/PackageCard';
import { PackageCardSkeleton } from '../components/SkeletonLoader';
import { LuxeSearchWidget } from '../components/LuxeSearchWidget';
import { LuxeOffersSection } from '../components/LuxeOffersSection';
import { Compass, Filter, Search, SlidersHorizontal, Sparkles, ShieldCheck, Tag } from 'lucide-react';

export const Packages = () => {
  const [searchParams] = useSearchParams();
  const destQueryParam = searchParams.get('dest');

  const { data: pkgData, loading: pkgLoading } = useQuery(GET_PACKAGES, {
    pollInterval: 10000,
    fetchPolicy: 'cache-and-network',
  });
  const { data: destData } = useQuery(GET_DESTINATIONS);

  const [selectedDestination, setSelectedDestination] = useState(destQueryParam || 'ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('ALL'); // 'ALL', 'UNDER_35', '35_TO_55', 'ABOVE_55'
  const [sortBy, setSortBy] = useState('RECOMMENDED'); // 'RECOMMENDED', 'PRICE_LOW', 'PRICE_HIGH', 'RATING'

  useEffect(() => {
    if (destQueryParam) {
      setSelectedDestination(destQueryParam);
    }
  }, [destQueryParam]);

  const filteredPackages = pkgData?.packages?.filter((pkg) => {
    // Destination filter
    if (selectedDestination !== 'ALL' && pkg.destinationSlug?.toLowerCase() !== selectedDestination.toLowerCase()) {
      return false;
    }
    // Search keyword
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const match =
        pkg.packageName?.toLowerCase().includes(term) ||
        pkg.hotel?.toLowerCase().includes(term) ||
        pkg.description?.toLowerCase().includes(term) ||
        pkg.destinationSlug?.toLowerCase().includes(term);
      if (!match) return false;
    }
    // Price filter
    if (priceFilter === 'UNDER_35' && pkg.price >= 35000) return false;
    if (priceFilter === '35_TO_55' && (pkg.price < 35000 || pkg.price > 55000)) return false;
    if (priceFilter === 'ABOVE_55' && pkg.price <= 55000) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'PRICE_LOW') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'PRICE_HIGH') return (b.price || 0) - (a.price || 0);
    if (sortBy === 'RATING') return (b.rating || 0) - (a.rating || 0);
    return 0; // Default RECOMMENDED
  });

  return (
    <div className="pt-28 pb-24 min-h-screen bg-warm-950 text-stone-100 font-serif relative overflow-hidden">
      {/* Ambient Warm Golden Backlight Glows */}
      <div className="absolute top-20 -left-48 w-96 h-96 rounded-full bg-amber-500/8 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 -right-48 w-96 h-96 rounded-full bg-yellow-500/8 blur-[170px] pointer-events-none" />

      {/* Top Search Widget Banner */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warm-900/80 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4 shadow-lg shadow-black/40 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> SAFAR Luxe Vacation Portal
          </div>
          <h1 className="text-3xl sm:text-5xl font-normal text-white tracking-tight font-cinzel">
            Explore Handcrafted <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 font-serif">Luxury Packages</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 font-light mt-3 max-w-lg mx-auto font-sans">
            Calibrated 5-day master itineraries, private suites, and seamless VIP logistics across our 13 global sanctuaries.
          </p>
        </div>

        {/* Embedded Luxe Search Console */}
        <LuxeSearchWidget
          onSearch={({ destination }) => {
            setSelectedDestination(destination);
          }}
        />
      </div>

      {/* Exclusive Bank & Promo Offers Strip */}
      <LuxeOffersSection />

      {/* Filter and Package Catalog Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        
        {/* Search, Filter Pills & Sort Bar */}
        <div className="p-5 sm:p-7 rounded-3xl bg-warm-900/80 border border-amber-500/25 mb-10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl space-y-5 font-sans">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search packages, luxury hotels, resorts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-warm-950/80 border border-amber-500/20 text-white text-xs focus:outline-none focus:border-amber-400 placeholder-stone-500 transition-colors"
              />
            </div>

            {/* Price Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-400 font-medium flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" /> Price:
              </span>
              {[
                { id: 'ALL', label: 'All Budgets' },
                { id: 'UNDER_35', label: '< ₹35k' },
                { id: '35_TO_55', label: '₹35k - ₹55k' },
                { id: 'ABOVE_55', label: '₹55k+ Ultra Luxe' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPriceFilter(p.id)}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    priceFilter === p.id
                      ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-stone-950 font-bold shadow-md shadow-amber-500/25'
                      : 'bg-warm-950/80 text-stone-300 border border-amber-500/20 hover:border-amber-400/50 hover:text-white font-medium'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-400 font-medium">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-warm-950 border border-amber-500/30 text-amber-300 font-medium focus:outline-none focus:border-amber-400 cursor-pointer [color-scheme:dark]"
              >
                <option value="RECOMMENDED">SAFAR Curated Best</option>
                <option value="PRICE_LOW">Price: Low to High</option>
                <option value="PRICE_HIGH">Price: High to Low</option>
                <option value="RATING">Highest Guest Rating</option>
              </select>
            </div>
          </div>

          {/* Destination Horizontal Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-amber-500/15 no-scrollbar">
            <button
              onClick={() => setSelectedDestination('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedDestination === 'ALL'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-warm-950/80 text-stone-300 border border-amber-500/20 hover:border-amber-400/50'
              }`}
            >
              All Destinations
            </button>
            {destData?.destinations?.map((dest) => (
              <button
                key={dest.id}
                onClick={() => setSelectedDestination(dest.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedDestination.toLowerCase() === dest.slug.toLowerCase()
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-warm-950/80 text-stone-300 border border-amber-500/20 hover:border-amber-400/50'
                }`}
              >
                {dest.name}
              </button>
            ))}
          </div>

        </div>

        {/* Results Count & Badges */}
        <div className="flex items-center justify-between mb-8 text-xs text-stone-400 font-sans font-light">
          <div>
            Showing <b className="text-amber-400 font-semibold">{filteredPackages?.length || 0}</b> luxury vacation packages
            {selectedDestination !== 'ALL' && <span> in <b className="text-white capitalize">{selectedDestination}</b></span>}
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Price Match Guarantee
            </span>
          </div>
        </div>

        {/* Package Grid */}
        {pkgLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <PackageCardSkeleton key={n} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages?.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} searchParamsString={searchParams.toString()} />
            ))}
            {filteredPackages?.length === 0 && (
              <div className="col-span-full text-center py-16 bg-warm-900/80 border border-amber-500/20 rounded-3xl p-8 shadow-xl font-sans">
                <Compass className="w-12 h-12 text-amber-500/50 mx-auto mb-3" />
                <h3 className="text-lg font-normal text-white mb-1 font-serif">No packages matched your filter</h3>
                <p className="text-xs text-stone-400 mb-4 font-light">Try clearing the search or choosing "All Destinations".</p>
                <button
                  onClick={() => { setSelectedDestination('ALL'); setSearchTerm(''); setPriceFilter('ALL'); }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs uppercase shadow-md shadow-amber-500/25 cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
