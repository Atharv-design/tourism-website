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

          {/* Architect & Creator Profile */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Platform Architect
            </h4>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white font-black text-sm flex items-center justify-center shadow-md">
                  A
                </div>
                <div>
                  <h5 className="text-sm font-extrabold text-stone-900 leading-tight">Atharv .R. Gupta</h5>
                  <span className="text-[11px] font-semibold text-amber-700">Lead Engineer & Creator</span>
                </div>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed font-normal">
                Architect of SAFAR Worldwide Luxury. Engineered with modern MERN architecture, Apollo GraphQL, and live 60fps canvas scrollytelling.
              </p>
            </div>
            <div className="text-xs text-stone-600 space-y-1.5 pt-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                <span>Verified Independent Engineering</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Handcrafted with Full-Stack Passion</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Security Seal */}
        <div className="pt-8 border-t border-[#E7B15B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#30261F]/60">
          <div>
            &copy; {new Date().getFullYear()} <span className="font-bold text-[#30261F]">SAFAR VIP</span>. Crafted by <span className="font-bold text-amber-800">Atharv .R. Gupta</span>.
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
