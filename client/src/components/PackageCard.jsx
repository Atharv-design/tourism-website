import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Building, Star, CheckCircle, ArrowRight, BedDouble, ShieldCheck, Sparkles } from 'lucide-react';
import { getDestinationFallback, handleImageError } from '../utils/imageFallback';

const optimizeImageUrl = (url, width = 640) => {
  if (!url) return url;
  if (url.includes('images.unsplash.com')) {
    const base = url.split('?')[0];
    return `${base}?auto=format&fit=crop&w=${width}&q=75`;
  }
  return url;
};

export const PackageCard = ({ pkg, searchParamsString = '' }) => {
  const emiPerMonth = Math.round((pkg.price || 30000) / 6);
  const strikePrice = Math.round((pkg.price || 30000) * 1.25);
  const targetUrl = searchParamsString ? `/packages/${pkg.id}?${searchParamsString}` : `/packages/${pkg.id}`;

  return (
    <div className="gold-bezel shimmer-sweep group rounded-3xl overflow-hidden flex flex-col justify-between font-sans">
      <div>
        {/* Media Header */}
        <div className="relative h-64 w-full overflow-hidden bg-warm-950">
          <img
            src={optimizeImageUrl(pkg.images?.[0] || getDestinationFallback(pkg.destinationSlug || pkg.destination?.slug || pkg.packageName, 'hero'))}
            alt={pkg.packageName}
            loading="lazy"
            onError={(e) => {
              handleImageError(e, getDestinationFallback(pkg.destinationSlug || pkg.destination?.slug || pkg.packageName, 'hero'));
            }}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/40 to-transparent" />
          
          {/* VIP Luxe Tag */}
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-warm-950/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md font-sans">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>SAFAR Luxe</span>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-warm-950/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1 shadow-md font-sans">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{pkg.rating || 4.9}</span>
          </div>

          {/* Bottom Duration & Free Cancellation Bar */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-sans">
            <span className="flex items-center gap-1.5 bg-warm-950/90 backdrop-blur-md px-3 py-1 rounded-xl border border-amber-500/30 text-stone-200 font-medium text-xs">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              {pkg.days}D / {pkg.nights}N
            </span>
            <span className="flex items-center gap-1 bg-emerald-950/90 backdrop-blur-md px-2.5 py-1 rounded-xl border border-emerald-500/40 text-emerald-300 font-medium text-[10px]">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Free Cancellation
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-1.5 text-amber-400 text-xs uppercase tracking-wider font-semibold mb-1.5 font-sans">
            <Building className="w-3.5 h-3.5 shrink-0 text-amber-400" />
            <span className="truncate">{pkg.hotel || '5-Star Luxury Resort'}</span>
          </div>

          <h3 className="text-xl font-normal text-white group-hover:text-amber-200 transition-colors mb-2 tracking-tight leading-snug font-cinzel">
            {pkg.packageName}
          </h3>

          <p className="text-xs text-stone-300 line-clamp-2 mb-4 leading-relaxed font-light font-sans">
            {pkg.description}
          </p>

          {/* Room Category & Meal Inclusions */}
          <div className="space-y-1.5 mb-4 p-3 rounded-2xl bg-warm-950/70 border border-amber-500/20 text-xs font-sans">
            <div className="flex items-center gap-2 text-stone-200">
              <BedDouble className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span className="font-semibold text-amber-300">Included:</span>
              <span className="text-stone-300 truncate font-light">Presidential / Ocean Suite</span>
            </div>
            {pkg.inclusions && pkg.inclusions.length > 0 && (
              <div className="flex items-center gap-2 text-stone-400 font-light">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span className="truncate">{pkg.inclusions[0]}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-amber-500/15 flex items-end justify-between font-sans">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-stone-500 line-through font-cinzel">₹{strikePrice.toLocaleString()}</span>
            <span className="text-[10px] font-bold uppercase text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-500/30">25% OFF</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-cinzel">₹{pkg.price?.toLocaleString()}</span>
            <span className="text-[10px] text-stone-400 font-light">/ person</span>
          </div>
          <span className="text-[10px] text-stone-400 block font-light">or ₹{emiPerMonth.toLocaleString()}/mo EMI</span>
        </div>

        <Link
          to={targetUrl}
          className="shimmer-sweep px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 flex items-center gap-1.5 shadow-[0_4px_20px_rgba(245,158,11,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer font-sans"
        >
          <span>Book Now</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </Link>
      </div>
    </div>
  );
};
