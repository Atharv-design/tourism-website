import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Building, Star, CheckCircle, ArrowRight, BedDouble, ShieldCheck, Sparkles } from 'lucide-react';

export const PackageCard = ({ pkg }) => {
  const emiPerMonth = Math.round((pkg.price || 30000) / 6);
  const strikePrice = Math.round((pkg.price || 30000) * 1.25);

  return (
    <div className="group rounded-3xl overflow-hidden bg-white border border-amber-500/25 hover:border-amber-500 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 shadow-[0_10px_30px_rgba(217,119,6,0.08)] hover:shadow-[0_20px_45px_rgba(217,119,6,0.18)]">
      <div>
        {/* Media Header */}
        <div className="relative h-64 w-full overflow-hidden bg-warm-100">
          <img
            src={pkg.images?.[0] || '/images/hero/hero1.jpg'}
            alt={pkg.packageName}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = '/images/destinations/maldives/maldives1.jpg';
            }}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/20 to-transparent" />
          
          {/* VIP Luxe Tag */}
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E7B15B]/50 text-[#C58A35] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3 text-[#C58A35]" />
            <span>SAFAR Luxe</span>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-amber-300 text-stone-900 text-xs font-bold flex items-center gap-1 shadow-md">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{pkg.rating || 4.9}</span>
          </div>

          {/* Bottom Duration & Free Cancellation Bar */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 bg-stone-900/85 backdrop-blur-md px-3 py-1 rounded-xl border border-white/20 text-white font-semibold text-xs">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              {pkg.days}D / {pkg.nights}N
            </span>
            <span className="flex items-center gap-1 bg-emerald-950/85 backdrop-blur-md px-2.5 py-1 rounded-xl border border-emerald-400/40 text-emerald-300 font-semibold text-[10px]">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Free Cancellation
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-1.5 text-amber-700 text-xs uppercase tracking-wider font-bold mb-1.5">
            <Building className="w-3.5 h-3.5 shrink-0 text-amber-600" />
            <span className="truncate">{pkg.hotel || '5-Star Luxury Resort'}</span>
          </div>

          <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors mb-2 tracking-tight leading-snug">
            {pkg.packageName}
          </h3>

          <p className="text-xs text-stone-600 line-clamp-2 mb-4 leading-relaxed font-normal">
            {pkg.description}
          </p>

          {/* Room Category & Meal Inclusions */}
          <div className="space-y-1.5 mb-4 p-3 rounded-2xl bg-offwhite-100 border border-amber-200/60 text-xs">
            <div className="flex items-center gap-2 text-stone-900">
              <BedDouble className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
              <span className="font-bold text-amber-800">Included:</span>
              <span className="text-stone-700 truncate font-medium">Presidential / Ocean Suite</span>
            </div>
            {pkg.inclusions && pkg.inclusions.length > 0 && (
              <div className="flex items-center gap-2 text-stone-600 font-normal">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span className="truncate">{pkg.inclusions[0]}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-amber-100 flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-stone-400 line-through">₹{strikePrice.toLocaleString()}</span>
            <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">25% OFF</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-amber-600 font-mono">₹{pkg.price?.toLocaleString()}</span>
            <span className="text-[10px] text-stone-500 font-medium">/ person</span>
          </div>
          <span className="text-[10px] text-stone-500 block font-mono">or ₹{emiPerMonth.toLocaleString()}/mo EMI</span>
        </div>

        <Link
          to={`/packages/${pkg.id}`}
          className="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white flex items-center gap-1.5 shadow-md shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>Book Now</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </Link>
      </div>
    </div>
  );
};
