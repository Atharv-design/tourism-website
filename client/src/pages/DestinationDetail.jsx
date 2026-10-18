import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_DESTINATION } from '../apollo/queries';
import { PackageCard } from '../components/PackageCard';
import { DetailSkeleton } from '../components/SkeletonLoader';
import DestinationWeather from '../components/DestinationWeather';
import DestinationCountryInfo from '../components/DestinationCountryInfo';
import OpenStreetMapWidget from '../components/OpenStreetMapWidget';
import {
  MapPin, Navigation, Info, Utensils, Compass, Mountain,
  Calendar, CheckCircle, ArrowRight, X, ChevronLeft, ChevronRight,
  Maximize2, DollarSign, Users, Clock, Sun, ShieldCheck, Sparkles,
  BedDouble, Coffee, Bath, Wifi, Check, Globe2
} from 'lucide-react';

export const DestinationDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('about');
  const [selectedSuiteIndex, setSelectedSuiteIndex] = useState(0);

  // Lightbox Modal state
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Budget Calculator state
  const [calcTravelers, setCalcTravelers] = useState(2);
  const [calcDays, setCalcDays] = useState(5);
  const [calcTier, setCalcTier] = useState('5-Star'); // '4-Star' | '5-Star' | 'Palace'

  const { data, loading, error } = useQuery(GET_DESTINATION, {
    variables: { slug },
  });

  const destination = data?.destination;

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error || !destination) {
    return (
      <div className="min-h-screen pt-32 text-center text-stone-400 bg-warm-950 font-serif">
        <h2 className="text-2xl font-bold mb-4 text-stone-100">Destination Not Found</h2>
        <Link to="/destinations" className="text-amber-400 underline font-semibold font-sans">Return to destinations catalog</Link>
      </div>
    );
  }

  const galleryImages = destination.gallery?.length > 0
    ? destination.gallery
    : [destination.heroImage];

  // Budget Calculation Formula
  const tierMultiplier = calcTier === 'Palace' ? 12000 : calcTier === '5-Star' ? 7500 : 4500;
  const estimatedCost = (tierMultiplier * calcDays * calcTravelers);

  // Suggested VIP Itinerary
  const itinerary = [
    { day: 'Day 01', title: 'VIP Airport Reception & Resort Check-in', desc: 'Private luxury chauffeur greets you with cold refreshments. Settle into your suite and enjoy a sunset welcome cocktail.' },
    { day: 'Day 02', title: 'Iconic Landmark & Heritage Immersion', desc: `Private escorted tour through ${destination.places?.[0] || 'popular monuments'} and ${destination.places?.[1] || 'historic sights'} with priority access.` },
    { day: 'Day 03', title: 'Exclusive Nature, Marine or Mountain Excursion', desc: `Experience the breathtaking grandeur of ${destination.things?.[0] || 'signature outdoor activity'} followed by scenic photography.` },
    { day: 'Day 04', title: 'Gastronomy & Cultural Discovery', desc: `Indulge in an exclusive private culinary tasting of ${destination.food?.[0] || 'local delicacies'} with wine pairing and local artisans.` },
    { day: 'Day 05', title: 'Spa Rejuvenation & Luxury Departure', desc: 'Morning herbal massage or pool leisure followed by private airport transfer with VIP lounge passes.' },
  ];

  // Verified 5-Star Luxury Suite & Hotel Bedroom Interior Images (Strictly Hotel Room Interiors)
  const luxuryHotelRoomImages = [
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', // Presidential Suite Master King Bed & Ambient Lighting
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', // Signature Panoramic Suite Bedroom
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80', // Deluxe 5-Star Bedroom with Velvet Headboard & Lounge
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80', // Penthouse Executive Bedroom Suite
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80', // Resort Overwater Luxury Bedchamber with Terrace Glass
    'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80', // Timber Alpine Chalet Luxury Bedroom
  ];

  const luxuryRoomTypes = [
    {
      id: 'presidential',
      name: 'Presidential Royal Master Suite',
      category: 'Ultra VIP Suite',
      pricePerNight: '₹65,000',
      size: '2,400 sq.ft',
      capacity: 'Up to 4 Guests',
      bed: 'Grand King Canopy Bed',
      image: luxuryHotelRoomImages[0],
      description: 'The pinnacle of private luxury. Features an exclusive oceanfront infinity plunge pool, glass floor panels, 24/7 dedicated private butler, and 180-degree sunset panorama.',
      amenities: [
        'Private Infinity Pool',
        '24/7 Dedicated Butler Service',
        'Complimentary Vintage Champagne',
        'Private Sun Deck & Direct Lagoon/Terrace Access',
        'Marble En-Suite Bathroom with Jacuzzi',
        'VIP Airport Chauffeur Rolls-Royce / Mercedes'
      ]
    },
    {
      id: 'executive',
      name: 'Executive Panoramic Ocean / Alpine Suite',
      category: 'Signature Suite',
      pricePerNight: '₹42,000',
      size: '1,450 sq.ft',
      capacity: '2-3 Guests',
      bed: 'California King Bed',
      image: luxuryHotelRoomImages[1],
      description: 'Designed for discerning couples. Enjoy an expansive open-plan lounge, cantilevered private balcony jacuzzi, bespoke teak furnishings, and daily sunset aperitifs.',
      amenities: [
        'Private Balcony Jacuzzi',
        'Sunset Champagne Service',
        'Complimentary Artisanal Minibar',
        'Panoramic Floor-to-Ceiling Windows',
        'Walk-in Rainforest Shower',
        'Priority Access to Michelin Dining'
      ]
    },
    {
      id: 'deluxe',
      name: 'Deluxe Heritage Luxury Room',
      category: 'Premium Luxury',
      pricePerNight: '₹28,000',
      size: '850 sq.ft',
      capacity: '2 Guests',
      bed: 'King Size Plush Bed',
      image: luxuryHotelRoomImages[2],
      description: 'An elegant retreat blending rich regional artisan decor with modern five-star opulence. Features private garden or valley terrace and gourmet breakfast.',
      amenities: [
        'Private Garden / Valley Terrace',
        'Artisanal Breakfast Buffet Included',
        'High-Speed Wi-Speed Wi-Fi & Smart Entertainment',
        'Italian Marble Bathroom with Deep Soak Tub',
        'Daily Turndown Service with Organic Chocolates'
      ]
    },
    {
      id: 'superior',
      name: 'Superior Boutique Sanctuary',
      category: 'Classic Boutique',
      pricePerNight: '₹19,500',
      size: '600 sq.ft',
      capacity: '2 Guests',
      bed: 'Queen Bed',
      image: luxuryHotelRoomImages[3],
      description: 'Chic, restful boutique sanctuary offering quintessential five-star comfort, local botanical bath amenities, and immediate access to the resort pool and wellness pavilion.',
      amenities: [
        'Pool & Wellness Pavilion Access',
        'Local Botanical Aromatherapy Amenities',
        'Rainforest Shower & Fluffy Robes',
        'Nespresso Coffee Machine & Gourmet Tea Bar',
        'Complimentary High-Speed Wi-Fi'
      ]
    }
  ];

  const roomsToDisplay = destination.roomTypes && destination.roomTypes.length > 0
    ? destination.roomTypes.map((r, i) => ({
        id: `room-${i}`,
        name: r.name,
        category: r.badge || (i === 0 ? 'Ultra VIP Suite' : i === 1 ? 'Signature Suite' : i === 2 ? 'Premium Luxury' : 'Classic Sanctuary'),
        pricePerNight: r.pricePerNight || `₹${Math.round(25000 + i * 15000).toLocaleString()}`,
        size: r.size || '1,200 sq.ft',
        capacity: r.capacity || (i === 0 ? 'Up to 4 Guests' : '2 Guests'),
        bed: r.bed || 'California King Bed',
        // Strictly use luxury hotel bedroom interior images
        image: luxuryHotelRoomImages[i % luxuryHotelRoomImages.length],
        description: r.description || `Exquisite luxury accommodation in ${destination.name}. Includes ${r.amenities?.join(', ')}.`,
        amenities: r.amenities?.length > 0 ? r.amenities : ['Private Balcony', 'Butler Service', 'High-Speed Wi-Fi', 'Luxury Ensuite Bath'],
      }))
    : luxuryRoomTypes;

  const selectedSuite = roomsToDisplay[selectedSuiteIndex] || roomsToDisplay[0];

  const handleSelectSuite = (index) => {
    setSelectedSuiteIndex(index);
  };

  const handleBookSuite = (suite) => {
    const targetPkg = destination.packages?.[0];
    if (targetPkg) {
      navigate(`/book/${targetPkg.id}?roomType=${encodeURIComponent(suite.name)}`);
    } else {
      const packagesEl = document.getElementById('packages-section');
      if (packagesEl) {
        packagesEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Enriched place intelligence metadata generator
  const getEnrichedPlace = (placeName, index) => {
    const attractionCategories = [
      'Historic Citadel & Fortress',
      'Panoramic Mountain Glacial Vista',
      'Sacred Heritage Sanctuary',
      'Private Yacht & Coastal Bay',
      'Artisanal Cultural Bazaar',
      'Scenic Alpine Valley Pass',
      'Royal Botanical Oasis',
      'Sunset Mirador Observatory',
      'Emerald Lagoon Sanctuary',
      'Highland Castle Retreat'
    ];
    const category = attractionCategories[index % attractionCategories.length];

    const curatedHighlights = [
      `Premier panoramic viewpoint offering rare golden-hour vistas, heritage stone architecture, and serene photo opportunities away from crowds.`,
      `Signature natural wonder renowned for its pristine azure horizon, dramatic topography, and peaceful walking promenades.`,
      `Centuries-old historic landmark featuring intricate craftsmanship, royal courtyards, and deep cultural reverence.`,
      `Exclusive coastal or valley vantage spot ideal for sunset champagne toasts and private guided exploration.`,
      `Celebrated cultural attraction showcasing centuries of regional arts, fragrant botanical aromas, and authentic native traditions.`
    ];
    const highlight = curatedHighlights[index % curatedHighlights.length];

    const bestTimings = ['06:30 AM - Sunrise Glory', '09:00 AM - Morning Quietude', '04:00 PM - Sunset Glow', '05:30 PM - Twilight Lantern Hour'];
    const bestTime = bestTimings[index % bestTimings.length];

    return {
      name: placeName,
      category,
      highlight,
      bestTime,
      duration: index % 2 === 0 ? '2 - 3 Hours' : 'Half Day Experience',
      distance: `${(index * 2.8 + 1.5).toFixed(1)} km from Resort Pavilion`
    };
  };

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextLightbox = () => setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  const prevLightbox = () => setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  const tabs = [
    { id: 'about', label: 'Overview', icon: Info },
    { id: 'rooms', label: 'Suites & Rooms', icon: BedDouble },
    { id: 'places', label: 'Iconic Attractions', icon: Mountain },
    { id: 'weather', label: 'Atmospheric Weather', icon: Sun },
    { id: 'country', label: 'Country Dossier', icon: Globe2 },
    { id: 'gallery', label: `Gallery (${galleryImages.length})`, icon: Maximize2 },
    { id: 'itinerary', label: 'VIP Itinerary', icon: Clock },
    { id: 'calculator', label: 'Cost Estimator', icon: DollarSign },
    { id: 'food', label: 'Haute Cuisine', icon: Utensils },
    { id: 'travel', label: 'Concierge Guide', icon: Calendar },
    { id: 'map', label: 'Cartography Map', icon: Navigation },
  ];

  return (
    <div className="min-h-screen pb-24 bg-warm-950 text-stone-100 font-serif relative overflow-hidden">
      {/* Ambient Warm Golden Backlight Glows */}
      <div className="absolute top-20 -left-48 w-96 h-96 rounded-full bg-amber-500/8 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 -right-48 w-96 h-96 rounded-full bg-yellow-500/8 blur-[170px] pointer-events-none" />

      {/* =========================================================================
          LIGHTBOX FULLSCREEN MODAL
          ========================================================================= */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-amber-500 hover:text-stone-950 transition-colors z-50 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevLightbox}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-amber-500 hover:text-stone-950 transition-colors z-50 cursor-pointer"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={galleryImages[lightboxIndex]}
              alt={`Photo ${lightboxIndex + 1}`}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <span className="text-sm font-semibold text-amber-400">
                Photo {lightboxIndex + 1} of {galleryImages.length}
              </span>
              <p className="text-xs text-stone-400 mt-1 font-sans">{destination.name} Luxury Showcase</p>
            </div>
          </div>

          <button
            onClick={nextLightbox}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-amber-500 hover:text-stone-950 transition-colors z-50 cursor-pointer"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      )}

      {/* =========================================================================
          HERO BANNER
          ========================================================================= */}
      <div className="relative h-[65vh] w-full overflow-hidden bg-warm-950">
        <img
          src={destination.heroImage}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/60 to-warm-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,158,11,0.18)_0%,transparent_60%)]" />

        <div className="absolute bottom-10 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-2 font-sans">
            <MapPin className="w-4 h-4" />
            <span>{destination.location || destination.name}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-normal text-white mb-4 tracking-tight drop-shadow-md font-serif">
            {destination.title || destination.name}
          </h1>

          <div className="flex flex-wrap items-center gap-4 font-sans">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination.name)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 text-xs font-bold shadow-lg cursor-pointer"
            >
              <Navigation className="w-4 h-4" /> Directions & Route
            </a>

            <button
              onClick={() => {
                setActiveTab('rooms');
                window.scrollTo({ top: 550, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-warm-900/80 hover:bg-warm-850 text-white border border-amber-500/30 text-xs font-semibold backdrop-blur-md cursor-pointer transition-colors"
            >
              <BedDouble className="w-4 h-4 text-amber-400" /> View Luxury Room Types
            </button>

            <button
              onClick={() => {
                setActiveTab('gallery');
                window.scrollTo({ top: 550, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-warm-900/60 hover:bg-warm-900 text-stone-300 hover:text-white border border-amber-500/20 text-xs font-medium backdrop-blur-md cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 text-amber-400" /> View All {galleryImages.length} Photos
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN INTERACTIVE CONTENT & TABS
          ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* TAB CONTROLS */}
        <div className="flex items-center gap-2.5 border-b border-amber-500/20 pb-4 overflow-x-auto no-scrollbar font-sans scroll-smooth">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer shadow-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-stone-950 font-bold shadow-lg shadow-amber-500/25 scale-[1.02]'
                    : 'bg-warm-900/90 text-stone-300 border border-amber-500/20 hover:border-amber-400/60 hover:text-white hover:bg-warm-850'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-stone-950' : 'text-amber-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB PANELS */}
        <div className="mt-8 p-6 sm:p-10 rounded-3xl bg-warm-900/80 border border-amber-500/25 shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl text-stone-200">
          {/* 1. OVERVIEW */}
          {activeTab === 'about' && (
            <div className="space-y-8 font-serif">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">Sanctuary Dossier</span>
                  <h3 className="text-3xl font-normal text-white mt-1">About {destination.name}</h3>
                </div>
                <span className="text-xs text-amber-300 font-semibold uppercase tracking-wider bg-warm-950 px-3.5 py-1.5 rounded-full border border-amber-500/30 font-sans">
                  Global Luxury Destination
                </span>
              </div>
              <p className="text-stone-300 leading-relaxed font-light text-base sm:text-lg font-sans">
                {destination.about}
              </p>

              {/* Quick Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-amber-500/15 font-sans">
                <div className="p-5 rounded-2xl bg-warm-950/70 border border-amber-500/20">
                  <Sun className="w-6 h-6 text-amber-400 mb-2" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Best Climate Period</h4>
                  <p className="text-xs text-stone-400 mt-1 font-light">{destination.travelInfo?.[1] || 'November to April'}</p>
                </div>
                <div className="p-5 rounded-2xl bg-warm-950/70 border border-amber-500/20">
                  <Mountain className="w-6 h-6 text-amber-400 mb-2" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Key Landmarks</h4>
                  <p className="text-xs text-stone-400 mt-1 font-light">{destination.places?.length || 10} Curated spots</p>
                </div>
                <div className="p-5 rounded-2xl bg-warm-950/70 border border-amber-500/20">
                  <ShieldCheck className="w-6 h-6 text-amber-400 mb-2" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Safety & Concierge</h4>
                  <p className="text-xs text-stone-400 mt-1 font-light">24/7 Dedicated Assistance</p>
                </div>
              </div>

              {/* ⭐ FEATURED LUXURY SUITES & BEDROOMS SHOWCASE (DIRECT ON OVERVIEW) */}
              <div className="pt-8 border-t border-amber-500/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">
                      Residences & Master Bedrooms
                    </span>
                    <h4 className="text-2xl font-normal text-white mt-1">Featured Suites in {destination.name}</h4>
                    <p className="text-xs text-stone-400 mt-1 font-sans font-light">
                      View genuine five-star master bedroom suites and select your preferred accommodation.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('rooms')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-warm-950 border border-amber-500/40 text-amber-300 hover:text-white hover:bg-amber-500/20 text-xs font-semibold transition-all cursor-pointer font-sans self-start sm:self-auto"
                  >
                    <BedDouble className="w-4 h-4 text-amber-400" />
                    <span>Explore All {roomsToDisplay.length} Suites</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
                  {roomsToDisplay.slice(0, 2).map((room, idx) => {
                    const isSelected = selectedSuiteIndex === idx;
                    return (
                      <div
                        key={room.id}
                        className={`group relative rounded-3xl overflow-hidden bg-gradient-to-b from-warm-900/90 to-warm-950 border transition-all duration-300 flex flex-col justify-between ${
                          isSelected
                            ? 'border-amber-400 ring-2 ring-amber-400/40 shadow-2xl shadow-amber-500/10'
                            : 'border-amber-500/20 hover:border-amber-400/50'
                        }`}
                      >
                        <div>
                          {/* Bedroom Photo */}
                          <div className="relative h-64 w-full overflow-hidden bg-warm-950">
                            <img
                              src={room.image}
                              alt={room.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/20 to-transparent" />
                            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-warm-950/90 text-amber-300 text-xs font-bold border border-amber-500/40 shadow-md">
                              {room.category}
                            </div>
                            <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-warm-950/90 text-amber-300 text-xs font-bold border border-amber-500/40 shadow-md font-serif">
                              {room.pricePerNight} <span className="text-[10px] text-stone-400 font-sans font-normal">/ night</span>
                            </div>
                            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-xs text-white">
                              <span className="px-2.5 py-1 rounded-md bg-warm-950/80 backdrop-blur-sm border border-amber-500/20 text-[11px]">
                                {room.size}
                              </span>
                              <span className="px-2.5 py-1 rounded-md bg-warm-950/80 backdrop-blur-sm border border-amber-500/20 text-[11px]">
                                {room.bed}
                              </span>
                            </div>
                          </div>

                          <div className="p-6">
                            <h5 className="text-xl font-normal text-white mb-2 font-serif">{room.name}</h5>
                            <p className="text-xs text-stone-300 leading-relaxed font-light mb-4">
                              {room.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {room.amenities.slice(0, 3).map((am, i) => (
                                <span key={i} className="text-[11px] px-2.5 py-1 rounded-full bg-warm-950 border border-amber-500/20 text-stone-300 flex items-center gap-1.5 font-light">
                                  <Check className="w-3 h-3 text-amber-400" /> {am}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="p-6 pt-0 flex items-center justify-between gap-3 border-t border-amber-500/15 mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectSuite(idx);
                              setActiveTab('rooms');
                            }}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-amber-400 text-stone-950 shadow-md'
                                : 'bg-warm-950 text-stone-300 hover:text-white border border-amber-500/30 hover:border-amber-400'
                            }`}
                          >
                            {isSelected ? '✓ Selected Room' : 'Select This Room'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleBookSuite(room)}
                            className="px-5 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-stone-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer"
                          >
                            <span>Reserve Suite</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Weather & Country Badges directly on overview */}
              <div className="pt-8 border-t border-amber-500/20 space-y-6">
                <DestinationWeather
                  latitude={destination.latitude}
                  longitude={destination.longitude}
                  destinationName={destination.name}
                />
                <DestinationCountryInfo countryName={destination.country || destination.name} />
              </div>
            </div>
          )}

          {/* LIVE WEATHER DEDICATED TAB */}
          {activeTab === 'weather' && (
            <div className="space-y-6">
              <div>
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">Atmospheric & Climate Feed</span>
                <h3 className="text-3xl font-normal text-white mt-1">Live Meteorology & Forecast for {destination.name}</h3>
                <p className="text-xs text-stone-400 mt-1 font-sans font-light">Real-time open data provided by Open-Meteo • Zero commercial cost</p>
              </div>
              <DestinationWeather
                latitude={destination.latitude}
                longitude={destination.longitude}
                destinationName={destination.name}
              />
            </div>
          )}

          {/* COUNTRY & SOVEREIGN INFO DEDICATED TAB */}
          {activeTab === 'country' && (
            <div className="space-y-6">
              <div>
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">Sovereign & State Intelligence</span>
                <h3 className="text-3xl font-normal text-white mt-1">National Dossier: {destination.country || destination.name}</h3>
                <p className="text-xs text-stone-400 mt-1 font-sans font-light">Sourced via REST Countries v5 API with verified flags, currencies, and time zones</p>
              </div>
              <DestinationCountryInfo countryName={destination.country || destination.name} />
            </div>
          )}

          {/* 2. DEDICATED LUXURY ROOMS & SUITES SECTION */}
          {activeTab === 'rooms' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">Accommodations & Residences</span>
                  <h3 className="text-3xl font-normal text-white mt-1">Suites & Master Bedrooms</h3>
                  <p className="text-xs text-stone-400 mt-1 font-sans font-light">
                    Handpicked 5-star suites with verified luxury standards in {destination.name}. Click to select your suite.
                  </p>
                </div>
                <div className="flex items-center gap-3 self-start sm:self-auto font-sans">
                  <button
                    type="button"
                    onClick={() => handleBookSuite(selectedSuite)}
                    className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-stone-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/25"
                  >
                    <span>Reserve Selected Suite</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Active Selection Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-warm-950 to-warm-950 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                    <BedDouble className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-amber-400 uppercase tracking-widest font-bold">Currently Selected:</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                        {selectedSuite.category}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white font-serif mt-0.5">{selectedSuite.name}</h4>
                    <span className="text-xs text-stone-400">{selectedSuite.bed} • {selectedSuite.size} • {selectedSuite.capacity}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="text-right">
                    <span className="text-xs text-stone-400 block">Nightly Rate</span>
                    <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
                      {selectedSuite.pricePerNight}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookSuite(selectedSuite)}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-stone-950 text-xs font-bold shadow-md cursor-pointer transition-transform hover:scale-105"
                  >
                    Confirm & Reserve
                  </button>
                </div>
              </div>

              {/* Room Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                {roomsToDisplay.map((room, idx) => {
                  const isSelected = selectedSuiteIndex === idx;
                  return (
                    <div
                      key={room.id}
                      onClick={() => handleSelectSuite(idx)}
                      className={`rounded-3xl overflow-hidden bg-gradient-to-b from-warm-900/90 to-warm-950/95 border transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.6)] cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-2xl shadow-amber-500/20'
                          : 'border-amber-500/20 hover:border-amber-400/60 hover:shadow-2xl'
                      }`}
                    >
                      <div>
                        {/* Room Photo */}
                        <div className="relative h-64 w-full overflow-hidden bg-warm-950">
                          <img
                            src={room.image}
                            alt={room.name}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-108"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-warm-950/90 via-transparent to-transparent" />
                          
                          <div className="absolute top-4 left-4 flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full bg-warm-950/90 text-amber-300 text-xs font-bold border border-amber-500/40 shadow-md">
                              {room.category}
                            </span>
                            {isSelected && (
                              <span className="px-3 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-bold shadow-md flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" /> Selected
                              </span>
                            )}
                          </div>

                          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-warm-950/90 text-amber-300 text-xs font-bold border border-amber-500/40 shadow-md font-serif">
                            {room.pricePerNight} <span className="text-[10px] text-stone-400 font-light font-sans">/ night</span>
                          </div>

                          <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 text-xs text-white font-medium">
                            <span className="px-2.5 py-1 rounded-md bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                              {room.size}
                            </span>
                            <span className="px-2.5 py-1 rounded-md bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                              {room.bed}
                            </span>
                            <span className="px-2.5 py-1 rounded-md bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                              {room.capacity}
                            </span>
                          </div>
                        </div>

                        {/* Room Details */}
                        <div className="p-6">
                          <div className="flex items-baseline justify-between gap-2 mb-2">
                            <h4 className="text-xl font-normal text-white font-serif">{room.name}</h4>
                            <span className="text-xs text-amber-400 font-semibold shrink-0">Click to Select</span>
                          </div>
                          <p className="text-xs text-stone-300 leading-relaxed font-light mb-5">
                            {room.description}
                          </p>

                          <div className="space-y-2 border-t border-amber-500/15 pt-4">
                            <span className="text-[10px] text-amber-400 uppercase tracking-widest font-bold block mb-2">
                              Included Suite Amenities:
                            </span>
                            {room.amenities.map((am, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs text-stone-300 font-light">
                                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span>{am}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 pt-0 border-t border-amber-500/15 mt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectSuite(idx);
                          }}
                          className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-amber-400 text-stone-950'
                              : 'bg-warm-950 text-stone-300 border border-amber-500/30 hover:border-amber-400'
                          }`}
                        >
                          {isSelected ? '✓ Currently Chosen' : 'Select This Room'}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookSuite(room);
                          }}
                          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-stone-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer"
                        >
                          Reserve Suite <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. PHOTO GALLERY */}
          {activeTab === 'gallery' && (
            <div className="font-serif">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-normal text-white">High-Resolution Photo Gallery</h3>
                  <p className="text-xs text-stone-400 mt-1 font-sans font-light">Click any image to enter full-screen viewer</p>
                </div>
                <span className="text-xs text-amber-400 font-semibold font-sans">
                  {galleryImages.length} High-Res Photos
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {galleryImages.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => openLightbox(i)}
                    className="group relative h-48 sm:h-56 rounded-2xl overflow-hidden cursor-pointer border border-amber-500/20 shadow-md hover:border-amber-400/60 transition-all bg-warm-950"
                  >
                    <img
                      src={img}
                      alt={`${destination.name} ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-warm-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="p-2 rounded-full bg-amber-500 text-stone-950 shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. VIP ITINERARY */}
          {activeTab === 'itinerary' && (
            <div className="font-serif">
              <h3 className="text-2xl font-normal text-white mb-2">Curated 5-Day VIP Experience</h3>
              <p className="text-xs text-stone-400 mb-8 font-sans font-light">Personalized schedule crafted by SAFAR concierge atelier</p>

              <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-amber-500/30 font-sans">
                {itinerary.map((item, idx) => (
                  <div key={idx} className="relative flex items-start gap-6 pl-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 flex items-center justify-center font-bold text-xs flex-shrink-0 z-10 shadow-md shadow-amber-500/25">
                      {idx + 1}
                    </div>
                    <div className="p-6 rounded-2xl bg-warm-950/80 border border-amber-500/20 flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">{item.day}</span>
                      </div>
                      <h4 className="text-base font-normal text-white mb-2 font-serif">{item.title}</h4>
                      <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. VACATION COST ESTIMATOR */}
          {activeTab === 'calculator' && (
            <div className="font-serif">
              <h3 className="text-2xl font-normal text-white mb-2">Estimated Holiday Calculator</h3>
              <p className="text-xs text-stone-400 mb-8 font-sans font-light">Compute instant budget benchmarks for {destination.name}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center font-sans">
                <div className="space-y-6">
                  {/* Travelers Slider */}
                  <div>
                    <div className="flex justify-between text-xs text-stone-300 font-semibold mb-2">
                      <span>Travelers:</span>
                      <span className="text-amber-400 font-bold text-sm font-serif">{calcTravelers} Persons</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={calcTravelers}
                      onChange={(e) => setCalcTravelers(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  {/* Duration Slider */}
                  <div>
                    <div className="flex justify-between text-xs text-stone-300 font-semibold mb-2">
                      <span>Trip Duration:</span>
                      <span className="text-amber-400 font-bold text-sm font-serif">{calcDays} Days</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="14"
                      value={calcDays}
                      onChange={(e) => setCalcDays(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  {/* Hotel Tier */}
                  <div>
                    <span className="block text-xs text-stone-300 font-semibold mb-2">Accommodation Level:</span>
                    <div className="grid grid-cols-3 gap-2">
                      {['4-Star', '5-Star', 'Palace'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setCalcTier(tier)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            calcTier === tier
                              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/25'
                              : 'bg-warm-950 text-stone-300 border border-amber-500/20 hover:border-amber-400/50'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Calculation Output Card */}
                <div className="p-8 rounded-3xl bg-warm-950/90 border border-amber-500/30 text-center shadow-2xl">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block mb-1">Estimated VIP Budget</span>
                  <div className="text-4xl sm:text-5xl font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 my-3 font-serif">
                    ₹{estimatedCost.toLocaleString()}
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed max-w-xs mx-auto mb-6 font-light">
                    Includes {calcTier} luxury stay, private daily chauffeur, breakfast buffet, and sightseeing passes for {calcTravelers} travelers.
                  </p>
                  <a
                    href="#packages-section"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-stone-950 text-xs font-bold shadow-md shadow-amber-500/25 cursor-pointer"
                  >
                    View Actual Packages Below <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 6. ATTRACTIONS */}
          {activeTab === 'places' && (
            <div className="font-serif">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">
                    Iconic Landmarks & Wonders
                  </span>
                  <h3 className="text-3xl font-normal text-white mt-1">Must-Visit Places in {destination.name}</h3>
                  <p className="text-xs text-stone-400 mt-1 font-sans font-light">
                    Hand-curated sanctuary sights, scenic viewpoints, and heritage destinations with VIP access guidance.
                  </p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.name + ' attractions')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-warm-950 border border-amber-500/40 text-amber-300 hover:text-white hover:bg-amber-500/20 text-xs font-semibold transition-all cursor-pointer font-sans self-start sm:self-auto"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  <span>Explore All on Google Maps</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                {destination.places?.map((place, idx) => {
                  const placeData = getEnrichedPlace(place, idx);
                  return (
                    <div
                      key={idx}
                      className="group p-6 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between"
                    >
                      <div>
                        {/* Header: Number & Category Badge */}
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="w-8 h-8 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs shadow-md">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] px-3 py-1 rounded-full bg-warm-950 text-amber-300 font-semibold border border-amber-500/30 truncate max-w-[200px]">
                            {placeData.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-lg font-normal text-white font-serif mb-2 group-hover:text-amber-300 transition-colors">
                          {placeData.name}
                        </h4>

                        {/* Description */}
                        <p className="text-xs text-stone-300 leading-relaxed font-light mb-5">
                          {placeData.highlight}
                        </p>
                      </div>

                      {/* Metadata Details & Direct Map Action */}
                      <div className="pt-4 border-t border-amber-500/15 space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-stone-400">
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-amber-400" />
                            {placeData.bestTime}
                          </span>
                          <span className="font-medium text-stone-300">
                            {placeData.duration}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[10px] text-amber-400/80 font-mono">
                            {placeData.distance}
                          </span>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place + ' ' + destination.name)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-amber-300 hover:text-amber-200 font-bold group-hover:translate-x-1 transition-all"
                          >
                            <span>Directions</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7. FOOD */}
          {activeTab === 'food' && (
            <div className="font-serif">
              <h3 className="text-2xl font-normal text-white mb-6">Signature Cuisine & Gastronomy</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 font-sans">
                {destination.food?.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-warm-950/80 border border-amber-500/20 flex items-center gap-3">
                    <Utensils className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-medium text-white block">{item}</span>
                      <span className="text-[10px] text-amber-400/80 uppercase tracking-widest font-semibold">Local Specialty</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. TRAVEL GUIDE */}
          {activeTab === 'travel' && (
            <div className="font-serif">
              <h3 className="text-2xl font-normal text-white mb-6">Practical Traveler Guidelines</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                {destination.travelInfo?.map((info, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-warm-950/80 border border-amber-500/20 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-stone-300 leading-relaxed font-light">{info}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. OPENSTREETMAP CARTOGRAPHY */}
          {activeTab === 'map' && (
            <div className="font-serif">
              <div className="mb-6">
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">Cartography & Spatial Navigation</span>
                <h3 className="text-2xl font-normal text-white mt-1">OpenStreetMap High-Precision Cartography</h3>
                <p className="text-xs text-stone-400 mt-1 font-sans font-light">
                  100% Free Open Spatial Data • Live destination pins, coordinates, and interactive zoom
                </p>
              </div>
              <OpenStreetMapWidget
                latitude={destination.latitude}
                longitude={destination.longitude}
                destinationName={destination.name}
                locationName={destination.location}
              />
            </div>
          )}
        </div>

        {/* DESTINATION PACKAGES */}
        <div id="packages-section" className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase font-sans">Handcrafted Itineraries</span>
              <h2 className="text-3xl sm:text-4xl font-normal text-white mt-1 font-serif">
                Packages in {destination.name}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.packages?.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
            {destination.packages?.length === 0 && (
              <div className="col-span-full text-center py-12 text-stone-400 font-sans font-light">
                No active packages available for {destination.name} right now.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
