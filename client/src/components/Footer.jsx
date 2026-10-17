import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Heart, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { SafarLogo } from './SafarLogo';

export const Footer = () => {
  return (
    <footer className="bg-[#F8F4EC] border-t border-[#E7B15B]/20 pt-16 pb-10 text-[#30261F]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block group">
              <SafarLogo variant="default" animated={false} showSubtitle={false} />
            </Link>
            <p className="text-sm text-stone-600 leading-relaxed font-normal">
              Curating elite international and domestic luxury holidays. Discover handcrafted 5-star sanctuaries, private overwater villas, and 24/7 dedicated travel concierge.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold bg-amber-100/70 border border-amber-300 px-3 py-1.5 rounded-full w-fit">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>100% Verified 5-Star Sanctuaries</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-4 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-amber-700 transition-colors">Home Experience</Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-amber-700 transition-colors">All 15 Destinations</Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-amber-700 transition-colors">Tour Packages & Suites</Link>
              </li>
              <li>
                <Link to="/my-bookings" className="hover:text-amber-700 transition-colors">My Bookings & Invoices</Link>
              </li>
            </ul>
          </div>

          {/* Top Global Escapes */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-4 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-amber-600" /> Top Sanctuaries
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link to="/destinations/maldives" className="hover:text-amber-700 transition-colors">Maldives Lagoon Overwater</Link></li>
              <li><Link to="/destinations/switzerland" className="hover:text-amber-700 transition-colors">Swiss Alpine Chalets</Link></li>
              <li><Link to="/destinations/paris" className="hover:text-amber-700 transition-colors">Parisian Haussmann Luxury</Link></li>
              <li><Link to="/destinations/dubai" className="hover:text-amber-700 transition-colors">Dubai Royal Penthouse Suites</Link></li>
              <li><Link to="/destinations/kashmir" className="hover:text-amber-700 transition-colors">Kashmir Dal Lake Heritage</Link></li>
              <li><Link to="/destinations/bali" className="hover:text-amber-700 transition-colors">Bali Private Pool Sanctuaries</Link></li>
            </ul>
          </div>

          {/* VIP Concierge & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2">VIP Concierge & Deals</h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              Subscribe to unlock private secret villa discounts, complimentary yacht charters, and member upgrades.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your VIP email"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-300 text-stone-900 text-xs focus:outline-none focus:border-amber-600 shadow-xs"
              />
              <button
                type="button"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs uppercase shadow-sm cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="pt-2 text-xs text-stone-600 space-y-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-600" />
                <span>24/7 Butler: +91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-600" />
                <span>concierge@travel100.vip</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Security Seal */}
        <div className="pt-8 border-t border-[#E7B15B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#30261F]/60">
          <div>
            &copy; {new Date().getFullYear()} <span className="font-bold text-[#30261F]">SAFAR VIP</span>. All rights reserved. Handcrafted Worldwide Luxury.
          </div>
          <div className="flex items-center gap-4 text-stone-600">
            <span>256-Bit SSL Encrypted</span>
            <span>•</span>
            <span>Free 24h Cancellation</span>
            <span>•</span>
            <span>Zero Convenience Fee</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
