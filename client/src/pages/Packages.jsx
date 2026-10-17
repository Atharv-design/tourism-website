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

  const { data: pkgData, loading: pkgLoading } = useQuery(GET_PACKAGES);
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
    <div className="pt-24 pb-20 min-h-screen bg-offwhite-50 text-stone-900">
      
      {/* Top Search Widget Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7B15B]/15 border border-[#E7B15B]/35 text-[#C58A35] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C58A35]" /> SAFAR Luxe Vacation Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
            Explore Handcrafted Luxury Packages
          </h1>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Search, Filter Pills & Sort Bar */}
        <div className="p-4 sm:p-6 rounded-3xl bg-white border border-amber-500/25 mb-8 shadow-md shadow-amber-900/5 space-y-4">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-amber-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search packages, luxury hotels, resorts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-amber-500 placeholder-stone-400"
              />
            </div>

            {/* Price Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-500 font-semibold flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" /> Price:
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
                  className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                    priceFilter === p.id
                      ? 'bg-amber-500 text-white font-bold shadow-md shadow-amber-500/25'
                      : 'bg-offwhite-100 text-stone-700 border border-stone-200 hover:border-amber-500/40'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-500 font-semibold">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-offwhite-100 border border-stone-200 text-amber-700 font-semibold focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="RECOMMENDED">SAFAR Curated Best</option>
                <option value="PRICE_LOW">Price: Low to High</option>
                <option value="PRICE_HIGH">Price: High to Low</option>
                <option value="RATING">Highest Guest Rating</option>
              </select>
            </div>
          </div>

          {/* Destination Horizontal Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-stone-100 no-scrollbar">
            <button
              onClick={() => setSelectedDestination('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedDestination === 'ALL'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/20'
                  : 'bg-offwhite-100 text-stone-700 border border-stone-200 hover:border-amber-500/40'
              }`}
            >
              All Destinations
            </button>
            {destData?.destinations?.map((dest) => (
              <button
                key={dest.id}
                onClick={() => setSelectedDestination(dest.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedDestination.toLowerCase() === dest.slug.toLowerCase()
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/20'
                    : 'bg-offwhite-100 text-stone-700 border border-stone-200 hover:border-amber-500/40'
                }`}
              >
                {dest.name}
              </button>
            ))}
          </div>

        </div>

        {/* Results Count & Badges */}
        <div className="flex items-center justify-between mb-6 text-xs text-stone-500">
          <div>
            Showing <b className="text-amber-700">{filteredPackages?.length || 0}</b> luxury vacation packages
            {selectedDestination !== 'ALL' && <span> in <b className="text-stone-900 capitalize">{selectedDestination}</b></span>}
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Price Match Guarantee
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
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
            {filteredPackages?.length === 0 && (
              <div className="col-span-full text-center py-16 bg-white border border-amber-500/20 rounded-3xl p-8 shadow-sm">
                <Compass className="w-12 h-12 text-amber-500/50 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-stone-900 mb-1">No packages matched your filter</h3>
                <p className="text-xs text-stone-500 mb-4">Try clearing the search or choosing "All Destinations".</p>
                <button
                  onClick={() => { setSelectedDestination('ALL'); setSearchTerm(''); setPriceFilter('ALL'); }}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-xs uppercase shadow-md shadow-amber-500/25"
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
