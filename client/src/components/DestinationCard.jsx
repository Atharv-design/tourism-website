import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Star, Compass, Sparkles } from 'lucide-react';

export const DestinationCard = ({ destination }) => {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="group relative block rounded-3xl overflow-hidden bg-white border border-amber-500/25 hover:border-amber-500 shadow-[0_10px_30px_rgba(217,119,6,0.08)] hover:shadow-[0_20px_45px_rgba(217,119,6,0.18)] transition-all duration-500 hover:-translate-y-1.5"
    >
      {/* Visual Media Header */}
      <div className="relative h-72 w-full overflow-hidden bg-warm-100">
        <img
          src={destination.heroImage}
          alt={destination.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/destinations/maldives/maldives1.jpg';
          }}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent" />
        
        {/* Floating Category Pill */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-amber-400 text-amber-900 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>Curated Sanctuary</span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-amber-300 text-stone-900 text-xs font-bold flex items-center gap-1 shadow-md">
          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span>4.9</span>
        </div>

        {/* Bottom Image Headline */}
        <div className="absolute bottom-4 left-5 right-5">
          <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{destination.location || destination.name}</span>
          </div>
          <h3 className="text-2xl font-black text-white group-hover:text-amber-300 transition-colors tracking-tight">
            {destination.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 relative bg-white">
        <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed mb-5 font-normal">
          {destination.about}
        </p>

        {/* Highlights Row */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-offwhite-100 border border-amber-200/80 text-stone-700">
            {destination.places?.length || 5}+ Verified Landmarks
          </span>
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-offwhite-100 border border-amber-200/80 text-stone-700">
            10-Photo Gallery
          </span>
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-offwhite-100 border border-amber-200/80 text-stone-700">
            5-Day VIP Plan
          </span>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-amber-100">
          <span className="text-xs text-stone-500 font-medium">
            Includes VIP Itinerary
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
            Explore Destination <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
};
