import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Star, Compass, Sparkles } from 'lucide-react';
import { getDestinationFallback, handleImageError } from '../utils/imageFallback';

const optimizeImageUrl = (url, width = 640) => {
  if (!url) return url;
  if (url.includes('images.unsplash.com')) {
    const base = url.split('?')[0];
    return `${base}?auto=format&fit=crop&w=${width}&q=75`;
  }
  return url;
};

export const DestinationCard = ({ destination }) => {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="gold-bezel shimmer-sweep group relative block rounded-3xl overflow-hidden font-sans"
    >
      {/* Visual Media Header */}
      <div className="relative h-72 w-full overflow-hidden bg-warm-950">
        <img
          src={optimizeImageUrl(destination.heroImage || getDestinationFallback(destination.slug || destination.name, 'hero'))}
          alt={destination.name}
          loading="lazy"
          onError={(e) => {
            handleImageError(e, getDestinationFallback(destination.slug || destination.name, 'hero'));
          }}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/40 to-transparent" />
        
        {/* Floating Category Pill */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-warm-950/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md font-sans">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Curated Sanctuary</span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-warm-950/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1 shadow-md font-sans">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>4.9</span>
        </div>

        {/* Bottom Image Headline */}
        <div className="absolute bottom-4 left-5 right-5">
          <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1 font-sans">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{destination.location || destination.name}</span>
          </div>
          <h3 className="text-2xl font-normal text-white group-hover:text-amber-200 transition-colors tracking-tight font-cinzel">
            {destination.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 relative bg-transparent">
        <p className="text-xs sm:text-sm text-stone-300 line-clamp-2 leading-relaxed mb-5 font-light font-sans">
          {destination.about}
        </p>

        {/* Highlights Row */}
        <div className="flex items-center gap-2 mb-5 flex-wrap font-sans">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-warm-950/80 border border-amber-500/20 text-stone-300">
            {destination.places?.length || 5}+ Verified Landmarks
          </span>
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-warm-950/80 border border-amber-500/20 text-stone-300">
            10-Photo Gallery
          </span>
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-warm-950/80 border border-amber-500/20 text-stone-300">
            5-Day VIP Plan
          </span>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-amber-500/15 font-sans">
          <span className="text-xs text-stone-400 font-light">
            Includes VIP Itinerary
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
            Explore Destination <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
};
