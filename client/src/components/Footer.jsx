import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, ShieldCheck, MapPin, ArrowUpRight, Lock, Award, Heart } from 'lucide-react';
import { SafarLogo } from './SafarLogo';

export const Footer = () => {
  return (
    <footer className="relative bg-warm-950 border-t border-amber-500/20 pt-20 pb-12 text-stone-300 overflow-hidden select-none">
      {/* Ambient Warm Golden Backlight Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-yellow-500/5 blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Column 1: Brand & Atelier Vision (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block group">
              <SafarLogo variant="dark" animated={false} showSubtitle={true} />
            </Link>

            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-sm">
              An exclusive global travel atelier curated for discerning wanderers. Handcrafting bespoke 5-star overwater sanctuaries, Alpine chalets, private yacht charters, and 24/7 VIP concierge odysseys worldwide.
            </p>

            {/* Verified Luxury Quality Seal */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-warm-900/80 border border-amber-500/30 text-amber-300 text-xs font-semibold backdrop-blur-md shadow-lg shadow-black/40">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>100% Audited 5-Star Sanctuaries</span>
            </div>
          </div>

          {/* Column 2: Curated Sanctuaries (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-5 flex items-center gap-2 font-serif">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Signature Sanctuaries</span>
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-light text-stone-300">
              {[
                { name: 'Maldives Overwater Villas', slug: 'maldives' },
                { name: 'Swiss Alpine Chalets', slug: 'switzerland' },
                { name: 'Dubai Royal Penthouses', slug: 'dubai' },
                { name: 'Tokyo Imperial Suites', slug: 'tokyo' },
                { name: 'Amalfi Coast Terraces', slug: 'amalfi' },
                { name: 'Kashmir Dal Lake Heritage', slug: 'kashmir' },
                { name: 'Ladakh High-Altitude Pass', slug: 'ladakh' },
                { name: 'Santorini Sunset Calderas', slug: 'santorini' },
              ].map((dest, i) => (
                <li key={i}>
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="hover:text-amber-300 transition-colors flex items-center justify-between group"
                  >
                    <span>{dest.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-600 group-hover:text-amber-400 transition-colors opacity-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation & VIP Services (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-5 flex items-center gap-2 font-serif">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Odyssey Portal</span>
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-light text-stone-300">
              <li>
                <Link to="/" className="hover:text-amber-300 transition-colors">3D Scroll Odyssey</Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-amber-300 transition-colors">All 13 Sanctuaries</Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-amber-300 transition-colors">Tour Packages & Rates</Link>
              </li>
              <li>
                <Link to="/my-bookings" className="hover:text-amber-300 transition-colors">My VIP Reservations</Link>
              </li>
              <li>
                <Link to="/partner-register" className="hover:text-amber-300 transition-colors text-amber-400 font-medium">List Your Luxury Hotel</Link>
              </li>
              <li>
                <Link to="/partner/login" className="hover:text-amber-300 transition-colors">Hotel Partner Portal</Link>
              </li>
              <li>
                <a href="#about-architect" className="hover:text-amber-300 transition-colors">Architect Manifesto</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform Architect Signature Showcase (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-5 flex items-center gap-2 font-serif">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Platform Architect</span>
            </h4>
            
            {/* Atharv .R. Gupta Signature Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-warm-900/90 to-warm-950/95 border border-amber-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.7)] backdrop-blur-xl">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-md flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-[14px] bg-warm-950 flex items-center justify-center">
                    <span className="text-base font-black text-amber-300 font-cinzel">A</span>
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-normal text-white font-cinzel tracking-wider leading-none">
                    Atharv .R. Gupta
                  </h5>
                  <span className="text-[10px] font-semibold text-amber-400 tracking-[0.2em] uppercase block mt-1 font-sans">
                    Lead Engineer & Architect
                  </span>
                </div>
              </div>

              <p className="text-xs text-stone-400 font-light leading-relaxed">
                Handcrafted from inception to deployment. Engineered with high-performance MERN architecture, live 60fps canvas scrollytelling, and real-time banking verification.
              </p>

              <div className="pt-3 mt-3 border-t border-amber-500/15 flex items-center gap-2 text-[11px] text-amber-300/80">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Verified Independent Craftsmanship</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Verified Trust Badges */}
        <div className="pt-8 border-t border-amber-500/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-light">
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()}</span>
            <span className="font-semibold text-stone-300">SAFAR LUXURY ODYSSEYS</span>
            <span>•</span>
            <span>Architected & Engineered by <strong className="text-amber-400 font-medium">Atharv .R. Gupta</strong></span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>256-Bit SSL Bank Encrypted</span>
            </span>
            <span>•</span>
            <span>Instant NPCI UPI Booking</span>
            <span>•</span>
            <span>Zero Convenience Fees</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
