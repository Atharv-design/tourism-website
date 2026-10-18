import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass, Search, Calendar, Users, MapPin, Sparkles,
  ShieldCheck, ArrowRight, CheckCircle2, ChevronDown, SlidersHorizontal,
  Hotel, Plane, Palmtree, Tag, Percent
} from 'lucide-react';

const destinationsList = [
  { slug: 'maldives', name: 'Maldives', country: 'Indian Ocean', price: '₹45,999' },
  { slug: 'switzerland', name: 'Switzerland', country: 'Europe', price: '₹58,999' },
  { slug: 'paris', name: 'Paris', country: 'France', price: '₹52,999' },
  { slug: 'dubai', name: 'Dubai', country: 'UAE', price: '₹38,999' },
  { slug: 'tokyo', name: 'Tokyo', country: 'Japan', price: '₹64,999' },
  { slug: 'amalfi', name: 'Amalfi Coast', country: 'Italy', price: '₹49,999' },
  { slug: 'bali', name: 'Bali', country: 'Indonesia', price: '₹32,999' },
  { slug: 'kashmir', name: 'Kashmir', country: 'India', price: '₹28,999' },
  { slug: 'ladakh', name: 'Ladakh', country: 'India', price: '₹34,999' },
  { slug: 'jaipur', name: 'Jaipur', country: 'India', price: '₹22,999' },
  { slug: 'iceland', name: 'Iceland', country: 'Nordic', price: '₹68,999' },
  { slug: 'santorini', name: 'Santorini', country: 'Greece', price: '₹56,999' },
];

export const LuxeSearchWidget = ({ compact = false, onSearch }) => {
  const navigate = useNavigate();

  // Active Tab: packages, hotels, villas
  const [activeTab, setActiveTab] = useState('packages');

  // Form State
  const [destination, setDestination] = useState('maldives');
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const [checkIn, setCheckIn] = useState(
    new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0]
  );
  const [checkOut, setCheckOut] = useState(
    new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0]
  );
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [guestsModalOpen, setGuestsModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('VIP 5-Star');

  const selectedDestObj = destinationsList.find((d) => d.slug === destination) || destinationsList[0];

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    setDestDropdownOpen(false);
    setGuestsModalOpen(false);

    if (onSearch) {
      onSearch({
        destination,
        checkIn,
        checkOut,
        adults,
        rooms,
        tier: selectedTier,
      });
      return;
    }

    // Default: Navigate to Packages page with search params
    navigate(`/packages?dest=${destination}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${adults}&rooms=${rooms}&tier=${encodeURIComponent(selectedTier)}`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto z-30 relative font-sans">
      {/* Category Tabs (Amber Light & Dark Obsidian) */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 font-serif">
        {[
          { id: 'packages', label: 'Holiday Packages', icon: Palmtree, badge: 'Popular' },
          { id: 'hotels', label: 'Luxury Stays & Resorts', icon: Hotel, badge: '5★ Verified' },
          { id: 'villas', label: 'Private Sanctuaries', icon: Sparkles, badge: 'VIP Only' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-t-2xl text-xs sm:text-sm font-normal tracking-wide transition-all cursor-pointer ${
                isActive
                  ? 'bg-warm-900/90 text-amber-300 border-t-2 border-x border-amber-500/40 shadow-lg'
                  : 'bg-warm-950/80 text-stone-400 hover:text-stone-200 hover:bg-warm-900/60 border-t border-x border-amber-500/15'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-stone-500'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold uppercase tracking-wider font-sans ${
                  isActive ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-warm-900 text-stone-400'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Search Container */}
      <div className="bg-warm-900/85 backdrop-blur-2xl border border-amber-500/25 rounded-3xl p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.7)] relative font-sans">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-3 items-stretch">
          
          {/* Segment 1: Destination Selection */}
          <div className="lg:col-span-4 relative bg-warm-950/80 hover:bg-warm-950 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-3.5 transition-all cursor-pointer group shadow-sm"
               onClick={() => { setDestDropdownOpen(!destDropdownOpen); setGuestsModalOpen(false); }}>
            <div className="flex items-center justify-between text-xs text-amber-400 font-bold uppercase tracking-wider mb-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> Destination
              </span>
              <span className="text-[10px] text-stone-400 group-hover:text-amber-300">Select</span>
            </div>
            <div className="text-lg sm:text-xl font-normal text-white truncate flex items-center justify-between font-serif">
              <span>{selectedDestObj.name}</span>
              <ChevronDown className="w-4 h-4 text-amber-400 group-hover:translate-y-0.5 transition-transform" />
            </div>
            <p className="text-xs text-stone-400 truncate mt-0.5 font-light">
              {selectedDestObj.country} • Starts {selectedDestObj.price}
            </p>

            {/* Destination Dropdown */}
            {destDropdownOpen && (
              <div 
                className="absolute left-0 top-full mt-2 w-72 sm:w-80 bg-warm-900/98 backdrop-blur-2xl border border-amber-500/30 rounded-2xl p-2 shadow-2xl max-h-72 overflow-y-auto z-50 divide-y divide-warm-800"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-3 py-2 text-[10px] font-bold tracking-widest text-amber-400 uppercase">
                  Select Sanctuary Destination
                </div>
                {destinationsList.map((dest) => (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => {
                      setDestination(dest.slug);
                      setDestDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-all cursor-pointer ${
                      destination === dest.slug
                        ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                        : 'text-stone-300 hover:bg-warm-800 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-white">{dest.name}</div>
                      <div className="text-[11px] text-stone-400">{dest.country}</div>
                    </div>
                    <span className="text-xs text-amber-400 font-serif font-semibold">{dest.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Segment 2: Check-In Date */}
          <div className="lg:col-span-2 bg-warm-950/80 hover:bg-warm-950 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-3.5 transition-all shadow-sm">
            <label className="block text-xs text-amber-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" /> Check-In
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-sm sm:text-base font-bold text-white focus:outline-none cursor-pointer [color-scheme:dark]"
            />
            <p className="text-[11px] text-stone-400 mt-0.5 font-light">Flexible dates</p>
          </div>

          {/* Segment 3: Check-Out Date */}
          <div className="lg:col-span-2 bg-warm-950/80 hover:bg-warm-950 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-3.5 transition-all shadow-sm">
            <label className="block text-xs text-amber-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" /> Check-Out
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm sm:text-base font-bold text-white focus:outline-none cursor-pointer [color-scheme:dark]"
            />
            <p className="text-[11px] text-stone-400 mt-0.5 font-light">5 Nights Recommended</p>
          </div>

          {/* Segment 4: Rooms & Guests Popover */}
          <div className="lg:col-span-2 relative bg-warm-950/80 hover:bg-warm-950 border border-amber-500/20 hover:border-amber-400/50 rounded-2xl p-3.5 transition-all cursor-pointer group shadow-sm"
               onClick={() => { setGuestsModalOpen(!guestsModalOpen); setDestDropdownOpen(false); }}>
            <div className="flex items-center justify-between text-xs text-amber-400 font-bold uppercase tracking-wider mb-1">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" /> Guests
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-amber-400 group-hover:translate-y-0.5 transition-transform" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white truncate font-serif">
              {adults} Adults, {rooms} {rooms === 1 ? 'Room' : 'Rooms'}
            </div>
            <p className="text-[11px] text-stone-400 mt-0.5 truncate font-light">{selectedTier}</p>

            {/* Guests Popover */}
            {guestsModalOpen && (
              <div 
                className="absolute right-0 sm:left-0 top-full mt-2 w-72 bg-warm-900/98 backdrop-blur-2xl border border-amber-500/30 rounded-2xl p-4 shadow-2xl z-50 space-y-4 text-stone-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-xs font-bold uppercase tracking-widest text-amber-400 border-b border-amber-500/20 pb-2">
                  Occupancy & Suite Preferences
                </div>
                
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">Adults</div>
                    <div className="text-[10px] text-stone-400 font-light">Ages 12+</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-8 h-8 rounded-full bg-warm-950 hover:bg-warm-800 text-amber-300 font-bold text-base flex items-center justify-center border border-amber-500/30 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-4 text-center font-bold text-white">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults(Math.min(10, adults + 1))}
                      className="w-8 h-8 rounded-full bg-warm-950 hover:bg-warm-800 text-amber-300 font-bold text-base flex items-center justify-center border border-amber-500/30 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Rooms */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">Rooms / Suites</div>
                    <div className="text-[10px] text-stone-400 font-light">Luxury suites</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setRooms(Math.max(1, rooms - 1))}
                      className="w-8 h-8 rounded-full bg-warm-950 hover:bg-warm-800 text-amber-300 font-bold text-base flex items-center justify-center border border-amber-500/30 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-4 text-center font-bold text-white">{rooms}</span>
                    <button
                      type="button"
                      onClick={() => setRooms(Math.min(5, rooms + 1))}
                      className="w-8 h-8 rounded-full bg-warm-950 hover:bg-warm-800 text-amber-300 font-bold text-base flex items-center justify-center border border-amber-500/30 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Tier Selection */}
                <div>
                  <div className="text-xs font-semibold text-stone-300 mb-2">Sanctuary Category:</div>
                  <div className="grid grid-cols-2 gap-2">
                    {['VIP 5-Star', 'Royal Penthouse', 'Overwater Villa', 'Heritage Suite'].map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setSelectedTier(tier)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          selectedTier === tier
                            ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                            : 'bg-warm-950 text-stone-300 hover:bg-warm-800'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setGuestsModalOpen(false)}
                  className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  Apply Selection
                </button>
              </div>
            )}
          </div>

          {/* Segment 5: Search Button */}
          <div className="lg:col-span-2 flex items-stretch">
            <button
              type="submit"
              className="w-full h-full min-h-[56px] rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_6px_25px_rgba(245,158,11,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Search className="w-5 h-5 stroke-[2.5]" />
              <span>SEARCH</span>
            </button>
          </div>

        </form>

        {/* Bottom Value-Add Strip */}
        <div className="mt-4 pt-4 border-t border-amber-500/15 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-stone-300 font-light">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Cancellation up to 24 hrs
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> ₹0 Booking Deposit Available
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> 100% Verified 5-Star Sanctuaries
            </span>
          </div>

          {/* Promo code badge */}
          <div className="flex items-center gap-2 bg-warm-950 border border-amber-500/30 px-3 py-1 rounded-full text-amber-300">
            <Tag className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px] font-medium">Use Code <span className="underline tracking-wider font-mono text-amber-400 font-bold">TRAVEL100</span> for 15% OFF</span>
          </div>
        </div>
      </div>
    </div>
  );
};
