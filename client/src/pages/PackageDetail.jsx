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
      <div className="min-h-screen pt-32 text-center text-stone-400 bg-warm-950 font-serif">
        <h2 className="text-2xl font-bold mb-4 text-stone-100">Package Not Found</h2>
        <Link to="/packages" className="text-amber-400 underline font-semibold">Return to packages list</Link>
      </div>
    );
  }

  const luxuryBedroomImages = [
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80', // Deluxe 5-Star Bedroom with Velvet Headboard
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', // Signature Panoramic Suite Bedroom
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', // Presidential Royal Suite Master King Bed
  ];

  const roomOptions = pkg.roomOptions?.length > 0 ? pkg.roomOptions.map((r, i) => ({
    ...r,
    image: r.image || luxuryBedroomImages[i % luxuryBedroomImages.length],
    description: r.description || (i === 2
      ? 'Ultra-exclusive private villa with personal plunge pool, dedicated butler, and panoramic view.'
      : i === 1
      ? 'Spacious executive sanctuary with cantilevered panoramic balcony and jacuzzi bath.'
      : 'Elegantly appointed 5-star haven with artisanal linens, rain shower, and courtyard garden.'),
  })) : [
    {
      type: 'Standard Luxury Room',
      priceMultiplier: 1.0,
      size: '650 sq.ft',
      bed: 'King Bed',
      image: luxuryBedroomImages[0],
      description: 'Elegantly appointed 5-star haven with artisanal linens, rain shower, and serene courtyard garden view.',
      features: ['Garden/Courtyard View', 'Free High-Speed Wi-Fi', 'Marble Bath & Rain Shower', 'Artisanal Breakfast']
    },
    {
      type: 'Executive Ocean/Valley Suite',
      priceMultiplier: 1.3,
      size: '1,200 sq.ft',
      bed: 'Grand King Bed',
      image: luxuryBedroomImages[1],
      description: 'Spacious executive sanctuary with cantilevered panoramic balcony, bespoke bar, and private jacuzzi bath.',
      features: ['Panoramic Balcony', 'Private Jacuzzi Bath', 'Complimentary Champagne', 'VIP Sunset Lounge Access']
    },
    {
      type: 'Presidential Royal VIP Villa',
      priceMultiplier: 1.7,
      size: '2,200 sq.ft',
      bed: 'Palace Master Canopy Bed',
      image: luxuryBedroomImages[2],
      description: 'Ultra-exclusive private sanctuary with personal plunge pool, 24/7 dedicated butler, and vintage champagne.',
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
    <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-warm-950 text-stone-100 font-serif">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-stone-400 mb-6 font-sans">
        <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/packages" className="hover:text-amber-400 transition-colors">Packages</Link>
        <span>/</span>
        <span className="text-amber-300 font-semibold truncate font-serif">{pkg.packageName}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT 2 COLUMNS: Images and Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Cover Image */}
          <div className="relative h-96 sm:h-[450px] rounded-3xl overflow-hidden bg-warm-900 border border-amber-500/25 shadow-2xl">
            <img
              src={pkg.images?.[0] || '/images/hero/hero1.jpg'}
              alt={pkg.packageName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-warm-950/95 via-warm-950/40 to-transparent"></div>

            <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-warm-950/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5 shadow-xl font-sans">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{pkg.rating || 4.9} Outstanding VIP Rating</span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2 font-sans">
                <MapPin className="w-4 h-4" />
                <span>{pkg.destination?.name || pkg.destinationSlug}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-stone-100 tracking-tight drop-shadow-md">
                {pkg.packageName}
              </h1>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-xl backdrop-blur-xl">
            <div className="text-center p-3 border-r border-amber-500/15 last:border-0">
              <Calendar className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-400 block uppercase tracking-wider font-sans">Duration</span>
              <span className="text-sm font-bold text-stone-100">{pkg.days}D / {pkg.nights}N</span>
            </div>
            <div className="text-center p-3 border-r border-amber-500/15 last:border-0">
              <Building className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-400 block uppercase tracking-wider font-sans">Hotel / Resort</span>
              <span className="text-sm font-bold text-stone-100 truncate block">{pkg.hotel}</span>
            </div>
            <div className="text-center p-3 border-r border-amber-500/15 last:border-0">
              <Users className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-400 block uppercase tracking-wider font-sans">Group Size</span>
              <span className="text-sm font-bold text-stone-100">Customizable</span>
            </div>
            <div className="text-center p-3">
              <Shield className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
              <span className="text-[11px] text-stone-400 block uppercase tracking-wider font-sans">Confirmation</span>
              <span className="text-sm font-bold text-stone-100">Instant VIP</span>
            </div>
          </div>

          {/* Package Overview */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-xl backdrop-blur-xl">
            <h3 className="text-xl font-bold text-stone-100 mb-3">Experience Overview</h3>
            <p className="text-stone-300 leading-relaxed font-normal text-base font-sans">
              {pkg.description}
            </p>
          </div>

          {/* ROOM TYPE SELECTION (CHOSEN FOR THIS PACKAGE & HOTEL) */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-xl backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest font-sans">Accommodations & Suites</span>
                <h3 className="text-2xl font-bold text-stone-100 mt-1">Select Room Category for {pkg.hotel}</h3>
                <p className="text-xs text-stone-400 mt-1 font-sans">
                  Choose your preferred bedroom suite level. Photos and amenities update your reservation live.
                </p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30 font-sans self-start sm:self-auto">
                Step 2: Choose Room
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {roomOptions.map((room, idx) => {
                const isSelected = selectedRoomIndex === idx;
                const roomPrice = Math.round(pkg.price * (room.priceMultiplier || 1.0));
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedRoomIndex(idx)}
                    className={`rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 border flex flex-col justify-between ${
                      isSelected
                        ? 'border-amber-400 bg-warm-900/90 shadow-2xl ring-2 ring-amber-400/60 shadow-amber-500/20 scale-[1.02]'
                        : 'border-amber-500/20 bg-warm-950/80 hover:border-amber-400/50 hover:bg-warm-900/50'
                    }`}
                  >
                    <div>
                      {/* Room Photo */}
                      <div className="relative h-44 w-full overflow-hidden bg-warm-950">
                        <img
                          src={room.image}
                          alt={room.type}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/20 to-transparent" />
                        
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-warm-950/90 text-amber-300 font-bold text-[10px] uppercase tracking-wider font-sans border border-amber-500/30">
                            {idx === 2 ? 'Presidential' : idx === 1 ? 'Executive' : 'Deluxe'}
                          </span>
                        </div>

                        {isSelected && (
                          <div className="absolute top-3 right-3">
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 font-bold text-[10px] uppercase tracking-wider font-sans flex items-center gap-1 shadow-md">
                              <Check className="w-3 h-3" /> Selected
                            </span>
                          </div>
                        )}

                        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white font-sans">
                          <span className="px-2 py-0.5 rounded bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                            {room.size}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                            {room.bed}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <h4 className="font-bold text-base text-stone-100 mb-1 font-serif">{room.type}</h4>
                        <p className="text-xs text-stone-300 font-sans font-light leading-relaxed mb-3 line-clamp-2">
                          {room.description}
                        </p>

                        <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif mb-4">
                          ₹{roomPrice.toLocaleString()} <span className="text-xs text-stone-400 font-sans font-normal">/ package</span>
                        </div>

                        <ul className="space-y-1.5 text-xs text-stone-300 border-t border-amber-500/15 pt-3 font-sans">
                          {room.features?.map((f, i) => (
                            <li key={i} className="flex items-center gap-1.5 font-light">
                              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span className="text-[11px]">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <div className={`py-2 text-center rounded-xl text-xs font-semibold font-sans transition-colors ${
                        isSelected
                          ? 'bg-amber-400 text-stone-950 font-bold'
                          : 'bg-warm-950 text-stone-400 border border-amber-500/20 hover:border-amber-400/50 hover:text-white'
                      }`}>
                        {isSelected ? '✓ Active Selection for Booking' : 'Click to Select This Suite'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Package Inclusions */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-xl backdrop-blur-xl">
            <h3 className="text-xl font-bold text-stone-100 mb-4">What's Included in This Package</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pkg.inclusions?.map((inc, i) => (
                <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-warm-950/80 border border-amber-500/20">
                  <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-xs text-stone-200 font-sans font-medium">{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT 1 COLUMN: Sticky Booking Summary Box */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 p-8 rounded-3xl bg-gradient-to-b from-warm-900/95 to-warm-950/98 border border-amber-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
            <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase block mb-1 font-sans">
              Reservation Summary
            </span>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
                ₹{calculatedPrice.toLocaleString()}
              </span>
              <span className="text-xs text-stone-400 font-sans">/ all inclusive</span>
            </div>

            <div className="space-y-3 pb-6 mb-6 border-b border-amber-500/15 text-sm font-sans">
              <div className="flex justify-between text-stone-300">
                <span>Selected Tier</span>
                <span className="font-semibold text-amber-300 text-right truncate max-w-[170px]">{currentRoom.type}</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Destination</span>
                <span className="font-semibold text-stone-100">{pkg.destination?.name || pkg.destinationSlug}</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Duration</span>
                <span className="font-semibold text-stone-100">{pkg.days} Days / {pkg.nights} Nights</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Hotel</span>
                <span className="font-semibold text-stone-100 truncate max-w-[150px]">{pkg.hotel}</span>
              </div>
            </div>

            <button
              onClick={handleBookNow}
              className="w-full py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 text-sm font-bold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 cursor-pointer hover:scale-[1.02] transition-all font-sans"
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

            <p className="text-[11px] text-center text-stone-400 mt-4 flex items-center justify-center gap-1 font-medium font-sans">
              🔒 Instant confirmation with digital tax invoice
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
