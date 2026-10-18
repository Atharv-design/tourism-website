import React, { useState } from 'react';
import { Tag, Sparkles, CreditCard, Gift, ArrowRight, Check } from 'lucide-react';

const offers = [
  {
    id: 'safar100',
    code: 'SAFAR100',
    category: 'VIP SELECTION',
    title: 'Flat 15% Instant Off on 5-Star Villas',
    description: 'Valid on Presidential Suites and Overwater Villas. Maximum discount up to ₹12,000.',
    bank: 'All Cards & Instant UPI',
    badge: 'Trending Deal',
    color: 'from-amber-50/80 to-amber-100/40 border-amber-300'
  },
  {
    id: 'hdfcvip',
    code: 'HDFCLUXURY',
    category: 'BANK EXCLUSIVE',
    title: 'Extra ₹5,000 Instant Off via HDFC Cards',
    description: 'Applicable on credit and debit cards for minimum booking value ₹40,000.',
    bank: 'HDFC Bank',
    badge: 'Bank Exclusive',
    color: 'from-sky-50/80 to-blue-50/40 border-blue-200'
  },
  {
    id: 'iciciluxe',
    code: 'ICICIVIP',
    category: 'PREMIUM CARDS',
    title: 'Up to ₹7,500 Off + Free Airport Sedan Transfer',
    description: 'Exclusive perk for ICICI Sapphiro & Emeralde Cardholders with private butler voucher.',
    bank: 'ICICI Bank',
    badge: 'VIP Transfer',
    color: 'from-orange-50/80 to-amber-50/40 border-orange-200'
  },
  {
    id: 'honeymoon',
    code: 'ROMANCE100',
    category: 'HONEYMOON SPECIAL',
    title: 'Free Sunset Yacht Cruise + Candlelight Dinner',
    description: 'Complimentary romantic experiences on Maldives, Paris, and Switzerland packages.',
    bank: 'Couples Only',
    badge: 'Value ₹18,000',
    color: 'from-rose-50/80 to-pink-50/40 border-pink-200'
  }
];

export const LuxeOffersSection = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-14 bg-warm-950/80 border-y border-amber-500/20 relative font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-semibold uppercase tracking-[0.2em] mb-3 font-sans">
              <Gift className="w-3.5 h-3.5 text-amber-400" /> SAFAR Luxe Member Privileges
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-tight font-serif">
              Exclusive Luxury Discounts & Sovereign Perks
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-300 mt-2 md:mt-0 font-sans font-light">
            Apply codes directly at checkout for instant deduction & VIP private transfers
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 font-sans">
          {offers.map((offer) => {
            const isCopied = copiedCode === offer.code;
            return (
              <div
                key={offer.id}
                className="p-6 rounded-2xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 hover:border-amber-400/60 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                      {offer.category}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-warm-950 text-amber-300 border border-amber-500/30 font-medium">
                      {offer.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-normal text-white mb-2 leading-snug font-serif">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-stone-300 leading-relaxed mb-5 font-light">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-amber-500/15 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-amber-300 bg-warm-950 px-2.5 py-1 rounded-lg border border-amber-500/30">
                    <Tag className="w-3 h-3 text-amber-400" />
                    <span>{offer.code}</span>
                  </div>

                  <button
                    onClick={() => handleCopy(offer.code)}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <span>Copy Code</span>
                        <ArrowRight className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
