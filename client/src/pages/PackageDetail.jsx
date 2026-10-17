import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_PACKAGE } from '../apollo/queries';
import { useAuth } from '../context/AuthContext';
import { DetailSkeleton } from '../components/SkeletonLoader';
import {
  Building, Calendar, Star, CheckCircle, Shield,
  ArrowRight, Users, Sparkles, MapPin, Lock, BedDouble, Crown, Check
} from 'lucide-react';

export const PackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, openAuthModal } = useAuth();

  const { data, loading, error } = useQuery(GET_PACKAGE, {
    variables: { id },
  });

  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);

  const pkg = data?.package;

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error || !pkg) {
    return (
      <div className="min-h-screen pt-32 text-center text-stone-600 bg-offwhite-50">
        <h2 className="text-2xl font-bold mb-4 text-stone-900">Package Not Found</h2>
        <Link to="/packages" className="text-amber-600 underline font-semibold">Return to packages list</Link>
      </div>
    );
  }

  const roomOptions = pkg.roomOptions?.length > 0 ? pkg.roomOptions : [
    {
      type: 'Standard Luxury Room',
      priceMultiplier: 1.0,
      size: '650 sq.ft',
      bed: 'King Bed',
      features: ['Garden/Courtyard View', 'Free High-Speed Wi-Fi', 'Marble Bath & Rain Shower', 'Artisanal Breakfast']
    },
    {
      type: 'Executive Ocean/Valley Suite',
      priceMultiplier: 1.3,
      size: '1,200 sq.ft',
      bed: 'Grand King Bed',
      features: ['Panoramic Balcony', 'Private Jacuzzi Bath', 'Complimentary Champagne', 'VIP Sunset Lounge Access']
    },
    {
      type: 'Presidential Royal VIP Villa',
      priceMultiplier: 1.7,
      size: '2,200 sq.ft',
      bed: 'Palace Master Canopy Bed',
      features: ['Private Plunge Pool', '24/7 Dedicated Butler', 'Rolls-Royce Chauffeur', 'Chef Tasting Dinner']
    },
  ];

  const currentRoom = roomOptions[selectedRoomIndex];
  const calculatedPrice = Math.round(pkg.price * (currentRoom.priceMultiplier || 1.0));

  const handleBookNow = () => {
    const bookingUrl = `/book/${pkg.id}?roomType=${encodeURIComponent(currentRoom.type)}&price=${calculatedPrice}`;

    if (!isAuthenticated) {
      // 🔒 TRIGGER IN-PAGE POP-UP MODAL!
      openAuthModal(() => {
        navigate(bookingUrl);
      });
    } else {
      navigate(bookingUrl);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-offwhite-50 text-stone-900">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-stone-500 mb-6">
        <Link to="/" className="hover:text-amber-600">Home</Link>
        <span>/</span>
        <Link to="/packages" className="hover:text-amber-600">Packages</Link>
        <span>/</span>
        <span className="text-amber-700 font-semibold truncate">{pkg.packageName}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT 2 COLUMNS: Images and Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Cover Image */}
          <div className="relative h-96 sm:h-[450px] rounded-3xl overflow-hidden bg-warm-100 border border-amber-500/25 shadow-md">
            <img
              src={pkg.images?.[0] || '/images/hero/hero1.jpg'}
              alt={pkg.packageName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-transparent"></div>

            <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-amber-400 text-amber-900 text-xs font-black flex items-center gap-1.5 shadow-md">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{pkg.rating || 4.9} Outstanding VIP Rating</span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                <span>{pkg.destination?.name || pkg.destinationSlug}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight drop-shadow-md">
                {pkg.packageName}
              </h1>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
            <div className="text-center p-3 border-r border-stone-100 last:border-0">
              <Calendar className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-500 block uppercase tracking-wider font-medium">Duration</span>
              <span className="text-sm font-bold text-stone-900">{pkg.days}D / {pkg.nights}N</span>
            </div>
            <div className="text-center p-3 border-r border-stone-100 last:border-0">
              <Building className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-500 block uppercase tracking-wider font-medium">Hotel / Resort</span>
              <span className="text-sm font-bold text-stone-900 truncate block">{pkg.hotel}</span>
            </div>
            <div className="text-center p-3 border-r border-stone-100 last:border-0">
              <Users className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-500 block uppercase tracking-wider font-medium">Group Size</span>
              <span className="text-sm font-bold text-stone-900">Customizable</span>
            </div>
            <div className="text-center p-3">
              <Shield className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-500 block uppercase tracking-wider font-medium">Confirmation</span>
              <span className="text-sm font-bold text-stone-900">Instant VIP</span>
            </div>
          </div>

          {/* Package Overview */}
          <div className="p-8 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
            <h3 className="text-xl font-bold text-stone-900 mb-3">Experience Overview</h3>
            <p className="text-stone-700 leading-relaxed font-normal text-base">
              {pkg.description}
            </p>
          </div>

          {/* ROOM TYPE SELECTION (Clearly presented with rich options) */}
          <div className="p-8 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-amber-700 text-xs font-bold uppercase tracking-wider">Accommodations & Suites</span>
                <h3 className="text-2xl font-black text-stone-900 mt-1">Select Room Category</h3>
                <p className="text-xs text-stone-500 mt-1">Choose your preferred suite level for this package</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {roomOptions.map((room, idx) => {
                const isSelected = selectedRoomIndex === idx;
                const roomPrice = Math.round(pkg.price * (room.priceMultiplier || 1.0));
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedRoomIndex(idx)}
                    className={`p-6 rounded-2xl cursor-pointer transition-all border flex flex-col justify-between ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/70 shadow-md ring-2 ring-amber-500'
                        : 'border-stone-200 bg-offwhite-100 hover:border-amber-400'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
                          {idx === 2 ? <Crown className="w-4 h-4" /> : <BedDouble className="w-4 h-4" />}
                        </div>
                        {isSelected && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white font-bold text-[10px] uppercase tracking-wider">
                            Selected
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-base text-stone-900 mb-1">{room.type}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-3 font-medium">
                        <span>{room.size || '750 sq.ft'}</span>
                        <span>•</span>
                        <span>{room.bed || 'King Bed'}</span>
                      </div>

                      <div className="text-lg font-black text-amber-600 font-mono mb-4">
                        ₹{roomPrice.toLocaleString()} <span className="text-xs text-stone-500 font-normal">/ pkg</span>
                      </div>

                      <ul className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200/80 pt-3">
                        {room.features?.map((f, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-stone-200/80 text-center">
                      <span className={`text-xs font-bold block ${isSelected ? 'text-amber-700' : 'text-stone-400'}`}>
                        {isSelected ? '✓ Active Selection' : 'Click to Select'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Package Inclusions */}
          <div className="p-8 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
            <h3 className="text-xl font-bold text-stone-900 mb-4">What's Included in This Package</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pkg.inclusions?.map((inc, i) => (
                <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-offwhite-100 border border-amber-200/80">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs text-stone-800 font-medium">{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT 1 COLUMN: Sticky Booking Summary Box */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 p-8 rounded-3xl bg-white border border-amber-500/30 shadow-xl shadow-amber-900/10">
            <span className="text-xs font-bold text-amber-700 tracking-widest uppercase block mb-1">
              Reservation Summary
            </span>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-black text-amber-600 font-mono">
                ₹{calculatedPrice.toLocaleString()}
              </span>
              <span className="text-xs text-stone-500">/ all inclusive</span>
            </div>

            <div className="space-y-3 pb-6 mb-6 border-b border-stone-100 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Selected Tier</span>
                <span className="font-semibold text-amber-800 text-right truncate max-w-[170px]">{currentRoom.type}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Destination</span>
                <span className="font-semibold text-stone-900">{pkg.destination?.name || pkg.destinationSlug}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Duration</span>
                <span className="font-semibold text-stone-900">{pkg.days} Days / {pkg.nights} Nights</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Hotel</span>
                <span className="font-semibold text-stone-900 truncate max-w-[150px]">{pkg.hotel}</span>
              </div>
            </div>

            <button
              onClick={handleBookNow}
              className="w-full py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 cursor-pointer hover:scale-105 transition-transform"
            >
              {isAuthenticated ? (
                <>
                  <span>Proceed to Reservation</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Sign In & Confirm Booking</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-stone-500 mt-4 flex items-center justify-center gap-1 font-medium">
              🔒 Instant confirmation with digital tax invoice
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
