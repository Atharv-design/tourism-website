import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Compass, CalendarCheck, LogOut, Menu, X, Sparkles, User, Search, Building2 } from 'lucide-react';
import { SafarNavbarLogo } from './SafarNavbarLogo';

export const Navbar = () => {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Destinations', path: '/destinations' },
    { label: 'Tour Packages', path: '/packages' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 w-full z-40 transition-all duration-300 bg-warm-950/90 backdrop-blur-3xl border-b border-amber-500/20 text-stone-100 shadow-[0_12px_35px_rgba(0,0,0,0.7)] font-sans">
      {/* Delicate Haute Horlogerie Gold Top Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/70 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Persistent SAFAR Navbar Logo with 10s Recurring Flight Animation */}
          <SafarNavbarLogo isDark={true} />

          {/* Desktop Nav Links & Ambient Status */}
          <div className="hidden md:flex items-center gap-9 font-sans">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs uppercase tracking-[0.18em] transition-all relative py-1 ${
                    isActive
                      ? 'text-amber-300 font-bold'
                      : 'text-stone-300 hover:text-amber-200 font-medium'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
                  )}
                </Link>
              );
            })}

            {/* Subtle Atelier Status Chip */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-warm-900/60 border border-amber-500/20 text-[10px] text-amber-200/80 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
              <span>13 Sanctuaries • VIP Concierge Online</span>
            </div>
          </div>

            {/* Right Action: User Auth or Google Login */}
          <div className="flex items-center gap-3 font-sans">
            {/* List Property / Hotel Partner Quick Link */}
            {user?.role === 'hotel_manager' || user?.role === 'super_admin' ? (
              <Link
                to="/partner/dashboard"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs tracking-wider uppercase shadow-md hover:brightness-110 transition-all"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Partner Desk</span>
              </Link>
            ) : (
              <Link
                to="/partner-register"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warm-900 hover:bg-warm-850 border border-amber-500/30 text-amber-300 hover:text-white text-xs font-semibold tracking-wider transition-all"
              >
                <span>List Property</span>
              </Link>
            )}

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-500/35 bg-warm-900/90 hover:bg-warm-850 text-stone-100 backdrop-blur-md shadow-xs transition-all cursor-pointer group"
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover border border-amber-400 shadow-xs" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-stone-950 flex items-center justify-center font-bold text-xs font-serif">
                      {user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                  )}
                  <span className="text-xs tracking-wider uppercase font-semibold hidden sm:inline text-stone-200 group-hover:text-amber-300 transition-colors">{user?.name}</span>
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-warm-900/98 backdrop-blur-2xl border border-amber-500/30 shadow-2xl py-2 z-50 divide-y divide-warm-800 text-stone-200">
                    <div className="px-4 py-2.5">
                      <p className="text-[10px] text-amber-400/80 uppercase tracking-widest font-semibold">Signed in as</p>
                      <p className="text-sm font-bold text-white truncate font-serif mt-0.5">{user?.email}</p>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/my-bookings"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-stone-300 hover:bg-warm-800 hover:text-amber-300 transition-colors font-medium"
                      >
                        <CalendarCheck className="w-4 h-4 text-amber-400" />
                        My Bookings & Invoices
                      </Link>

                      {user?.role === 'hotel_manager' || user?.role === 'super_admin' ? (
                        <Link
                          to="/partner/dashboard"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-amber-300 hover:bg-warm-800 hover:text-amber-200 transition-colors font-semibold"
                        >
                          <Sparkles className="w-4 h-4 text-amber-400" />
                          Hotel Partner Portal
                        </Link>
                      ) : (
                        <Link
                          to="/partner-register"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-stone-300 hover:bg-warm-800 hover:text-amber-300 transition-colors font-medium"
                        >
                          <Sparkles className="w-4 h-4 text-amber-400" />
                          List Your Hotel
                        </Link>
                      )}
                    </div>
                    <div className="py-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors font-medium text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-400" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuthModal()}
                className="shimmer-sweep flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/40 bg-gradient-to-r from-warm-900 via-warm-850 to-warm-900 hover:border-amber-400 text-stone-100 hover:text-amber-200 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.5)] backdrop-blur-md"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Login with Google</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-stone-300 hover:text-white hover:bg-warm-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Slide-Out Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-500/20 space-y-2 bg-warm-950/98 rounded-b-2xl px-2 shadow-2xl font-sans">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  location.pathname === link.path
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold'
                    : 'text-stone-300 hover:bg-warm-900 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                to="/my-bookings"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-stone-300 hover:bg-warm-900 hover:text-white"
              >
                My Bookings & Invoices
              </Link>
            )}
          </div>
        )}

      </div>
    </nav>
  );
};
