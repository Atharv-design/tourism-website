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
    <section className="py-12 bg-offwhite-200/50 border-y border-amber-500/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B15B]/15 text-[#C58A35] border border-[#E7B15B]/40 text-xs font-bold uppercase tracking-wider mb-2">
              <Gift className="w-3.5 h-3.5 text-[#C58A35]" /> SAFAR Luxe Member Privileges
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
              Exclusive Luxury Discounts & Bank Perks
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 md:mt-0">
            Apply codes directly at checkout for instant savings & VIP transfers
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.map((offer) => {
            const isCopied = copiedCode === offer.code;
            return (
              <div
                key={offer.id}
                className={`p-5 rounded-2xl bg-gradient-to-br ${offer.color} border bg-white shadow-sm flex flex-col justify-between hover:scale-[1.02] hover:shadow-md transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      {offer.category}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-stone-700 border border-stone-200 font-semibold shadow-xs">
                      {offer.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-stone-900 mb-2 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-300">
                    <Tag className="w-3 h-3 text-amber-600" />
                    <span>{offer.code}</span>
                  </div>

                  <button
                    onClick={() => handleCopy(offer.code)}
                    className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied!</span>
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
