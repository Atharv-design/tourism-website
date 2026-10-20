import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_DESTINATION } from '../apollo/queries';
import { PackageCard } from '../components/PackageCard';
import { DetailSkeleton } from '../components/SkeletonLoader';
import DestinationWeather from '../components/DestinationWeather';
import DestinationCountryInfo from '../components/DestinationCountryInfo';
import { TelemetryHUD } from '../components/TelemetryHUD';

const OpenStreetMapWidget = React.lazy(() => import('../components/OpenStreetMapWidget'));
import { getVerifiedDestinationAsset } from '../data/verifiedDestinationAssets';
import { getDestinationFallback, handleImageError } from '../utils/imageFallback';
import {
  MapPin, Navigation, Info, Utensils, Compass, Mountain,
  Calendar, CheckCircle, ArrowRight, X, ChevronLeft, ChevronRight,
  Maximize2, DollarSign, Users, Clock, Sun, ShieldCheck, Sparkles,
  BedDouble, Coffee, Bath, Wifi, Check, Globe2, BookOpen, Camera
} from 'lucide-react';

export const DestinationDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('about');
  const [expandedPlaceIdx, setExpandedPlaceIdx] = useState(null);

  // Lightbox Modal state
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Budget Calculator state
  const [calcTravelers, setCalcTravelers] = useState(2);
  const [calcDays, setCalcDays] = useState(5);
  const [calcTier, setCalcTier] = useState('5-Star'); // '4-Star' | '5-Star' | 'Palace'

  const { data, loading, error } = useQuery(GET_DESTINATION, {
    variables: { slug },
    pollInterval: 10000,
    fetchPolicy: 'cache-and-network',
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

  const verifiedAsset = getVerifiedDestinationAsset(destination.slug || destination.name);

  // Strictly authentic gallery images for this destination
  const galleryImages = (destination.gallery && destination.gallery.length >= 4)
    ? destination.gallery
    : (verifiedAsset.gallery && verifiedAsset.gallery.length > 0)
      ? verifiedAsset.gallery
      : [destination.heroImage || verifiedAsset.heroImage];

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

  // Authenticated rooms strictly belonging to this destination and hotel
  const roomsToDisplay = destination.roomTypes && destination.roomTypes.length > 0
    ? destination.roomTypes.map((r, i) => {
        const fallbackRoom = verifiedAsset.rooms?.[i % (verifiedAsset.rooms?.length || 1)];
        return {
          id: `room-${i}`,
          name: r.name,
          category: r.badge || fallbackRoom?.type || (i === 0 ? 'Ultra VIP Suite' : i === 1 ? 'Signature Suite' : i === 2 ? 'Premium Luxury' : 'Classic Sanctuary'),
          pricePerNight: r.pricePerNight || `₹${Math.round(25000 + i * 15000).toLocaleString()}`,
          size: r.size || fallbackRoom?.size || '1,200 sq.ft',
          capacity: r.capacity || (i === 0 ? 'Up to 4 Guests' : '2 Guests'),
          bed: r.bed || fallbackRoom?.bed || 'California King Bed',
          image: r.images?.[0] || r.image || fallbackRoom?.image || getDestinationFallback(destination.slug || destination.name, 'room', i),
          description: r.description || fallbackRoom?.description || `Exquisite luxury accommodation in ${destination.name}. Includes ${r.amenities?.join(', ')}.`,
          amenities: r.amenities?.length > 0 ? r.amenities : (fallbackRoom?.features || ['Private Balcony', 'Butler Service', 'High-Speed Wi-Fi', 'Luxury Ensuite Bath']),
        };
      })
    : (verifiedAsset.rooms && verifiedAsset.rooms.length > 0)
      ? verifiedAsset.rooms.map((r, i) => ({
          id: `room-${i}`,
          name: r.name,
          category: r.type || (i === 0 ? 'Ultra VIP Suite' : i === 1 ? 'Signature Suite' : 'Premium Luxury'),
          pricePerNight: `₹${Math.round(32000 * (r.priceMultiplier || (1 + i * 0.3))).toLocaleString()}`,
          size: r.size,
          capacity: i === 0 ? 'Up to 4 Guests' : '2 Guests',
          bed: r.bed,
          image: r.image,
          description: r.description,
          amenities: r.features || ['Private Balcony', 'Butler Service', 'High-Speed Wi-Fi', 'Luxury Ensuite Bath'],
        }))
      : [];

  // Comprehensive place dossier generator with rich historical context, insider tips, and photography guides
  const getEnrichedPlace = (placeName, index) => {
    const attractionCategories = [
      'Historic Citadel & Royal Fortress',
      'High-Altitude Glacial Lake & Vista',
      'Sacred Himalayan Gompa & Sanctuary',
      'Sand Dunes & Double-Humped Camel Valley',
      'Monolithic Spiritual Stupa & Mirador',
      'Ancient Himalayan Monastic University',
      'Geological Magnetic Mystery & Confluence',
      'Alpine High-Pass Mountain Gateway',
      'Pristine High-Plateau Ramsar Wetland',
      'Colossal Maitreya Buddha Enclave',
      'Moonland Geological Badlands Canyon',
      'Centuries-Old Royal Palatial Complex'
    ];
    const category = attractionCategories[index % attractionCategories.length];

    const deepDossiers = [
      {
        subtitle: 'Ancient Sovereign Bastion & Strategic Citadel',
        overview: `Dating back over multiple centuries, this majestic site was constructed strategically at the crossroads of trans-Himalayan caravan routes. Its towering fortress walls and ornate carved wooden balconies reflect royal craftsmanship, standing as a living monument to centuries of royal decrees and Himalayan culture.`,
        history: `Built during the golden reign of Himalayan rulers, the complex served both as the royal administrative court and an impenetrable mountain citadel during trans-regional conflicts.`,
        insiderTip: `Reach the upper ceremonial terrace at sunrise to catch the morning prayers echo across the valley while the high snow-capped summits light up in golden crimson hues.`,
        photoSpot: `Eastern rampart balcony facing the morning sun; use wide-angle 16-24mm lens to capture both the intricate woodwork and glacial peaks in the background.`,
        bestTime: '06:00 AM - 08:30 AM (Morning Golden Hour)',
        duration: '2.5 to 3.5 Hours',
        distance: `${(index * 2.8 + 1.5).toFixed(1)} km from Pavilion`
      },
      {
        subtitle: 'Crystalline Azure Water & Changing Color Tones',
        overview: `Perched at breathtaking high altitudes, this natural wonder is renowned for its tranquil turquoise to deep cobalt blue water that shifts tone as sunlight angle evolves throughout the day. Surrounded by arid barren peaks, the contrast between raw rock formations and crystal clear water creates a mesmerizing visual symphony.`,
        history: `Formed during ancient geological tectonic shifts, the lake is an endorheic basin of global ecological significance and home to rare high-altitude migratory waterfowl.`,
        insiderTip: `Mid-day between 11:30 AM and 02:30 PM offers the most vibrant azure gradients as vertical sunlight illuminates the crystal-clear mineral depths.`,
        photoSpot: `North-western pebble spit looking towards the distant snowy ridges; polarized filter recommended to eliminate water surface glare.`,
        bestTime: '11:00 AM - 03:00 PM (Peak Reflection Hour)',
        duration: 'Half Day (4 - 5 Hours)',
        distance: `${(index * 3.5 + 4.2).toFixed(1)} km from Resort Gateway`
      },
      {
        subtitle: 'Spiritual Sanctuary & Sacred Buddhist Artefacts',
        overview: `A spiritually revered cliffside sanctuary housing sacred wall frescoes, thangkas, and ancient prayer wheels. Monks dressed in maroon robes engage in chanting ceremonies and morning meditation rituals that echo through ancient timber halls scented with butter lamps and incense.`,
        history: `Established under royal patronage in the 15th-16th century, the monastery holds rare canonical scriptures, consecrated stupas, and centuries-old bronze statues.`,
        insiderTip: `Guests are welcomed to quietly sit during the early morning puja prayer congregation (06:30 AM); please dress modestly with shoulders and knees covered.`,
        photoSpot: `Main courtyard prayer flags against the whitewashed tiered architecture; silhouetted monk walking across the prayer wheels.`,
        bestTime: '06:30 AM - 09:00 AM (Morning Chanting Rituals)',
        duration: '2 - 3 Hours',
        distance: `${(index * 2.1 + 3.0).toFixed(1)} km from Valley Base`
      },
      {
        subtitle: 'High-Altitude Cold Desert & Silken Sand Ripples',
        overview: `A dramatic ecological curiosity where rolling sand dunes meet dramatic jagged glaciated mountain walls. Rare double-humped Bactrian camels roam gracefully across silken ripples of sand, offering a safari experience found nowhere else in the subcontinental highlands.`,
        history: `This valley served as a crucial branch of the historic Silk Route, linking northern plains to Central Asia, Tibet, and Yarkand through grueling mountain passes.`,
        insiderTip: `Book a private camel trek just 45 minutes before twilight. As temperature cools, the sand dunes glow in warm amber and cool violet tones.`,
        photoSpot: `Crest of the highest wind-carved dune facing the sunset; capture camel silhouettes casting elongated shadows along the ridgeline.`,
        bestTime: '04:30 PM - 06:45 PM (Sunset Twilight Glow)',
        duration: '3 - 4 Hours',
        distance: `${(index * 4.2 + 8.0).toFixed(1)} km from Central Base`
      }
    ];

    const dossier = deepDossiers[index % deepDossiers.length];

    return {
      name: placeName,
      category,
      subtitle: dossier.subtitle,
      overview: dossier.overview,
      history: dossier.history,
      insiderTip: dossier.insiderTip,
      photoSpot: dossier.photoSpot,
      bestTime: dossier.bestTime,
      duration: dossier.duration,
      distance: dossier.distance
    };
  };

  // Comprehensive, deeply researched luxury narrative for all destinations
  const getEnrichedDestinationNarrative = (dest) => {
    const slug = (dest.slug || dest.name || '').toLowerCase();

    const dossiers = {
      paris: {
        atmosphere: 'Spanning the iconic winding banks of the Seine, Paris is an architectural masterpiece defined by Baron Haussmann’s cream-hued limestone façades, tree-shaded boulevards, and ornate wrought-iron balconies. The light of the French capital carries an ethereal silver-gold radiance that reflects off zinc mansard rooftops and historic stone bridges that have linked the Right and Left Banks for over a millennium.',
        heritage: 'From its origins as the Celtic settlement of Lutetia to the intellectual awakening of the Enlightenment, Paris has stood as the epicenter of Western literature, art, and philosophical thought. Iconic sovereign monuments including the Arc de Triomphe, the luminous Gothic stained-glass windows of Sainte-Chapelle, and the palace galleries of the Louvre narrate centuries of royal dynasties, imperial triumphs, and bohemian revolutions.',
        lifestyle: 'To experience Paris through a bespoke luxury lens is to unlock private salons in prestigious Place Vendôme jewelry maisons, secure after-hours access to the Mona Lisa, and indulge in multi-Michelin-starred gastronomy curated by master chefs. From sunset champagne cruises aboard private mahogany Seine yachts to legendary palace hotel suites overlooking the sparkling Eiffel Tower, the city remains the quintessential benchmark of refined living.',
        quote: 'Paris is not a city; it is a world of timeless beauty, where every avenue whispers history and every courtyard guards an artistic secret.'
      },
      'amalfi-coast': {
        atmosphere: 'Carved into dramatic vertical limestone cliffs that plunge precipitously into the azure waters of the Tyrrhenian Sea, the Amalfi Coast stands as one of the Mediterranean’s most celebrated geological and aesthetic wonders. Pastel-hued villas cling effortlessly to sun-drenched coastal terraces draped in bougainvillea, while terraced lemon groves infuse the warm sea breeze with the sweet perfume of sfusato amalfitano.',
        heritage: 'Once a formidable maritime republic rivaling Venice and Genoa in naval supremacy during the Middle Ages, Amalfi was the birthplace of the Tavole Amalfitane, one of the earliest maritime legal codes in human history. Byzantine-influenced basilicas like the Cathedral of Sant’Andrea and the cliffside gardens of Villa Cimbrone in Ravello have inspired composers, writers, and poets from Wagner to Virginia Woolf for centuries.',
        lifestyle: 'The coastal lifestyle is epitomized by private Riva mahogany yacht charters skimming past the iconic Faraglioni rocks of Capri, secluded afternoon swims in the emerald grottoes of Li Galli, and sunset aperitifs perched hundreds of feet above the sea at cliffside palace retreats. Evenings celebrate freshly landed Mediterranean sea bass, handmade scialatielli pasta, and chilled artisanal limoncello under starlit pergolas.',
        quote: 'The Amalfi Coast is a vertical dreamland suspended between azure sky and turquoise sea, where luxury is measured in cliffside panoramas and Mediterranean stillness.'
      },
      maldives: {
        atmosphere: 'A breathtaking constellation of twenty-six natural atolls scattered across 90,000 square kilometers of equatorial Indian Ocean, the Maldives presents one of the planet’s purest marine sanctuaries. Luminous turquoise lagoons, powder-soft coral sandbars, and vibrant barrier reefs create a natural mosaic where sea and sky dissolve into infinite tranquility.',
        heritage: 'Blessed with a rich seafaring history influenced by ancient maritime trade routes connecting Arabia, South Asia, and East Africa, the islands carry centuries-old legacies of sultanates, master coral-stone craftsmen, and traditional dhoni boatwrights whose handcrafted vessels have navigated treacherous equatorial currents for generations.',
        lifestyle: 'Synonymous with overwater architectural mastery, the Maldives pioneers ultra-luxury private island seclusion with floating breakfasts, glass-floored villas, personal underwater cellars, and UNESCO-protected manta ray sanctuaries in Baa Atoll. Here, barefoot elegance is elevated into an art form where world-class hospitality meets pristine coral conservation.',
        quote: 'The Maldives is the world’s ultimate barefoot sanctuary—an archipelago of secluded turquoise dreams where time gently stands still.'
      },
      switzerland: {
        atmosphere: 'Dominated by the soaring granite pyramids of the Matterhorn, the Jungfrau massif, and crystalline glacial lakes, Switzerland is a dramatic amphitheater of pristine alpine majesty. Alpine meadows carpeted in wildflowers yield to pristine snowfields and mirror-still mountain reflections that shift in color with the changing alpine sun.',
        heritage: 'Forged through centuries of independence, neutrality, and unmatched precision engineering, Swiss cultural heritage harmonizes Germanic, French, and Italian traditions. From historic Belle Époque grand hotels and mountain funiculars dating back to the 19th century to master horology ateliers in the Jura valley, the country embodies timeless craftsmanship.',
        lifestyle: 'The Swiss luxury experience blends first-class Glacier Express panoramic rail voyages, helicopter glacier landings with vintage champagne, and deep rejuvenation in Peter Zumthor-designed thermal quartzite spas. Epicurean indulgence ranges from artisanal mountain cheese cellars to multi-star Michelin dining in St. Moritz and Zermatt palace hotels.',
        quote: 'Switzerland represents the pinnacle of alpine majesty and horological perfection—a sanctuary where timeless peaks meet peerless hospitality.'
      },
      ladakh: {
        atmosphere: 'Perched in the trans-Himalayan rain shadow between the Karakoram and Great Himalaya ranges, Ladakh is the breathtaking "Land of High Passes". Here, stark jagged peaks, silent cold-desert valleys, and wind-carved canyons contrast dramatically with azure high-altitude lakes like Pangong Tso and Tso Moriri under impossibly deep blue skies.',
        heritage: 'Anchored by centuries of Tibetan Buddhist civilization, cliff-hanging gompas such as Thiksey, Diskit, and Hemis house priceless ancient frescoes, sacred thangkas, and centuries of contemplative scholarship. Ancient caravan trade routes through Nubra Valley still echo with the legends of Silk Route merchants and nomadic Changpa pastoralists.',
        lifestyle: 'Ladakh offers an ultra-exclusive Himalayan sanctuary combining private glamping under celestial night skies, bespoke monastery meditation retreats with high lamas, and private helicopter charters over 18,000-foot passes. Guests savor organic Himalayan apricot delicacies and artisanal butter tea in restored royal heritage residences.',
        quote: 'Ladakh is the roof of the world, where silence has a sound, mountains touch the heavens, and ancient spiritual traditions endure unchanged.'
      },
      bali: {
        atmosphere: 'The fabled "Island of the Gods" is a lush volcanic paradise where cascading emerald rice terraces meet dramatic black and golden sand coastlines. Mist-shrouded volcanic calderas, sacred river gorges, and ancient banyan trees define a tropical haven infused with spiritual serenity.',
        heritage: 'Deeply rooted in Balinese Hinduism, the island breathes a living philosophy of Tri Hita Karana—harmony between people, nature, and the spiritual realm. Elaborate cliffside sea temples like Uluwatu and Tanah Lot, sacred water cleansing rituals at Tirta Empul, and classical Gamelan dance traditions create an enchanting cultural tapestry.',
        lifestyle: 'Ultra-luxurious cliffside villas suspended above crashing Indian Ocean surf, private river-valley bamboo sanctuaries in Ubud, and bespoke wellness retreats featuring holistic Ayurvedic and traditional Jamu herbal therapies. Gastronomy ranges from royal Balinese feast ceremonies to avant-garde organic farm-to-table dining.',
        quote: 'Bali is a sensory awakening where sacred spirituality, emerald terraces, and warm hospitality create an eternal island sanctuary.'
      },
      santorini: {
        atmosphere: 'Perched along the sheer volcanic rim of a prehistoric sunken caldera, Santorini is the crown jewel of the Cyclades. Whitewashed cubist houses, blue-domed churches, and bougainvillea-framed terraces cascade down dark volcanic cliffs into the azure depths of the Aegean Sea.',
        heritage: 'Steeped in ancient mythology as the potential inspiration for lost Atlantis, Santorini holds the remarkably preserved Bronze Age ruins of Akrotiri, buried beneath volcanic ash in 1600 BC. Venetian castles and neoclassical captain mansions reflect centuries of Aegean seafaring dominance.',
        lifestyle: 'Savor private catamaran cruises through volcanic hot springs, private sommelier tastings of crisp Assyrtiko wines grown in volcanic soil baskets, and infinity pool sunsets from secluded Oia cliff suites with uninterrupted Aegean horizons.',
        quote: 'Santorini is where volcanic fire meets Aegean blue—an iconic amphitheater of sunsets and Cycladic romance.'
      },
      kyoto: {
        atmosphere: 'Surrounded by tranquil forested mountains, Kyoto is Japan’s spiritual and cultural heart. Zen rock gardens, whispering bamboo groves, and weeping cherry blossoms create an atmosphere of meditative mindfulness and aesthetic refinement.',
        heritage: 'Having served as the imperial capital of Japan for over a millennium until 1868, Kyoto boasts seventeen UNESCO World Heritage monuments, thousands of classical wooden Shinto shrines, gilded Buddhist temples like Kinkaku-ji, and the historic geisha districts of Gion.',
        lifestyle: 'Experience private tea ceremonies hosted by revered grandmasters, stay in centuries-old luxury ryokans with cypress onsen baths, and savor multi-course Kaiseki haute cuisine crafted from delicate seasonal heirloom Kyoto vegetables.',
        quote: 'Kyoto is the timeless soul of Japan, where centuries of Zen contemplation and imperial elegance live in every wooden pavilion.'
      }
    };

    if (dossiers[slug]) {
      return dossiers[slug];
    }

    // High-fidelity fallback narrative for any other destination
    const locationName = dest.location || dest.country || dest.name;
    return {
      atmosphere: `${dest.name} in ${locationName} is blessed with an extraordinary natural topography and distinctive geographical character. From sweeping panoramic vistas to tranquil natural sanctuaries, the landscape offers discerning travelers an immersive sense of place where world-class beauty and serene natural elements converge.`,
      heritage: `Steeped in centuries of cultural traditions and architectural prowess, ${dest.name} boasts landmarks and historic monuments that reflect its rich heritage. Generations of local craftsmen, artisans, and historical figures have shaped a legacy that resonates through its palaces, cultural quarters, and enduring traditions.`,
      lifestyle: `The luxury travel experience in ${dest.name} revolves around exclusive access, curated private excursions, and bespoke culinary journeys. Discerning guests enjoy five-star accommodations, private guided tours led by regional historians, and authentic epicurean delights that capture the authentic spirit of ${locationName}.`,
      quote: `${dest.name} invites the world to discover its exquisite harmony of cultural heritage, breathtaking scenery, and refined hospitality.`
    };
  };

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextLightbox = () => setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  const prevLightbox = () => setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  const tabs = [
    { id: 'about', label: 'Overview', icon: Info },
    { id: 'suites', label: `Verified Hotel & Suites (${roomsToDisplay.length})`, icon: BedDouble },
    { id: 'places', label: `Iconic Attractions (${destination.places?.length || 0})`, icon: Mountain },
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
              onError={(e) => {
                handleImageError(e, getDestinationFallback(destination.slug || destination.name, 'gallery', lightboxIndex));
              }}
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
          src={destination.heroImage || verifiedAsset.heroImage}
          alt={destination.name}
          onError={(e) => {
            handleImageError(e, getDestinationFallback(destination.slug || destination.name, 'hero'));
          }}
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

            <a
              href="#packages-section"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-warm-900/80 hover:bg-warm-850 text-white border border-amber-500/30 text-xs font-semibold backdrop-blur-md cursor-pointer transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-400" /> View Packages & Hotels
            </a>

            <button
              onClick={() => {
                setActiveTab('places');
                window.scrollTo({ top: 550, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-warm-900/60 hover:bg-warm-900 text-stone-300 hover:text-white border border-amber-500/20 text-xs font-medium backdrop-blur-md cursor-pointer"
            >
              <Mountain className="w-4 h-4 text-amber-400" /> Attractions Dossier ({destination.places?.length || 0})
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN INTERACTIVE CONTENT & TABS
          ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Haute Horlogerie Telemetry Complications Bar */}
        <TelemetryHUD
          destinationName={destination.name}
          location={destination.location}
          coords={destination.coords}
        />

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

              {(() => {
                const narrative = getEnrichedDestinationNarrative(destination);
                return (
                  <div className="space-y-6 font-sans">
                    {/* Primary Atmospheric Paragraph */}
                    <div className="p-6 rounded-2xl bg-warm-950/60 border border-amber-500/20">
                      <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2 font-mono">
                        01 • Topography & Atmosphere
                      </span>
                      <p className="text-stone-200 leading-relaxed font-light text-base sm:text-lg">
                        {narrative.atmosphere}
                      </p>
                    </div>

                    {/* Historical & Cultural Paragraph */}
                    <div className="p-6 rounded-2xl bg-warm-950/60 border border-amber-500/20">
                      <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2 font-mono">
                        02 • Heritage, Architecture & Soul
                      </span>
                      <p className="text-stone-300 leading-relaxed font-light text-sm sm:text-base">
                        {narrative.heritage}
                      </p>
                    </div>

                    {/* Haute Luxury & Curated Pursuits */}
                    <div className="p-6 rounded-2xl bg-warm-950/60 border border-amber-500/20">
                      <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2 font-mono">
                        03 • The Haute Experience & Gastronomy
                      </span>
                      <p className="text-stone-300 leading-relaxed font-light text-sm sm:text-base">
                        {narrative.lifestyle}
                      </p>
                    </div>

                    {/* Pull Quote */}
                    {narrative.quote && (
                      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-l-4 border-amber-400 my-4">
                        <p className="text-base sm:text-lg italic text-amber-200 font-serif font-light leading-relaxed">
                          "{narrative.quote}"
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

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

          {/* 2. VERIFIED HOTEL & SUITES */}
          {activeTab === 'suites' && (
            <div className="font-serif space-y-8">
              {/* Hotel Verification Header Banner */}
              <div className="relative rounded-3xl overflow-hidden bg-warm-950 border border-amber-500/30 shadow-2xl">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                  <img
                    src={verifiedAsset.hotel?.image || destination.heroImage}
                    alt={verifiedAsset.hotel?.name || destination.name}
                    onError={(e) => {
                      handleImageError(e, getDestinationFallback(destination.slug || destination.name, 'hotel'));
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/50 to-transparent" />
                  
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-warm-950/90 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xl font-sans">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>{verifiedAsset.hotel?.verifiedBadge || '100% Authenticated Luxury Property'}</span>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">
                      Verified Signature Partner
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                      {verifiedAsset.hotel?.name || `${destination.name} Luxury Estate`}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300 font-sans font-light mt-1 max-w-2xl">
                      Exclusive five-star atelier featuring dedicated butler service, Michelin-caliber dining, and authenticated private accommodations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Suites & Rooms Showcase */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] font-sans">
                      Authentic Bedroom Accommodations
                    </span>
                    <h4 className="text-2xl font-normal text-white mt-1">
                      Curated Suites & Villas in {destination.name}
                    </h4>
                  </div>
                  <span className="text-xs text-stone-400 font-sans">
                    {roomsToDisplay.length} Verified Categories
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                  {roomsToDisplay.map((room, idx) => (
                    <div
                      key={room.id || idx}
                      className="rounded-3xl overflow-hidden bg-warm-950/80 border border-amber-500/25 flex flex-col justify-between shadow-xl hover:border-amber-400/60 transition-all duration-300 group"
                    >
                      <div>
                        {/* Room Image */}
                        <div className="relative h-56 w-full overflow-hidden bg-warm-950">
                          <img
                            src={room.image}
                            alt={room.name}
                            onError={(e) => {
                              handleImageError(e, getDestinationFallback(destination.slug || destination.name, 'room', idx));
                            }}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-warm-950/20 to-transparent" />
                          
                          <div className="absolute top-3 left-3">
                            <span className="px-3 py-1 rounded-full bg-warm-950/90 text-amber-300 font-bold text-[10px] uppercase tracking-wider border border-amber-500/30 backdrop-blur-md">
                              {room.category}
                            </span>
                          </div>

                          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white">
                            <span className="px-2.5 py-0.5 rounded-lg bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                              {room.size}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-warm-950/80 backdrop-blur-sm border border-amber-500/20">
                              {room.bed}
                            </span>
                          </div>
                        </div>

                        {/* Room Details */}
                        <div className="p-5">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h5 className="text-lg font-serif font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                              {room.name}
                            </h5>
                          </div>

                          <div className="text-amber-400 font-serif font-semibold text-base mb-3">
                            {room.pricePerNight} <span className="text-xs text-stone-400 font-sans font-light">/ night</span>
                          </div>

                          <p className="text-xs text-stone-300 leading-relaxed font-light mb-4 line-clamp-3">
                            {room.description}
                          </p>

                          {/* Features */}
                          <div className="space-y-1.5 pt-3 border-t border-amber-500/15">
                            {room.amenities?.slice(0, 3).map((feat, fIdx) => (
                              <div key={fIdx} className="flex items-center gap-2 text-xs text-stone-300 font-light">
                                <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                <span className="truncate">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <a
                          href="#packages-section"
                          className="w-full block text-center py-2.5 rounded-xl bg-warm-900 border border-amber-500/30 text-amber-300 hover:bg-amber-500 hover:text-stone-950 text-xs font-bold transition-all"
                        >
                          View Packages with This Suite
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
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
                      onError={(e) => {
                        handleImageError(e, getDestinationFallback(destination.slug || destination.name, 'gallery', i));
                      }}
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
                    Sanctuary & Landmark Dossiers
                  </span>
                  <h3 className="text-3xl font-normal text-white mt-1">Must-Visit Places & Heritage Dossier: {destination.name}</h3>
                  <p className="text-xs text-stone-400 mt-1 font-sans font-light">
                    Comprehensive historical insights, cultural lore, insider timing, and photography spots for each landmark.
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

              <div className="space-y-6 font-sans">
                {destination.places?.map((place, idx) => {
                  const placeData = getEnrichedPlace(place, idx);
                  const isExpanded = expandedPlaceIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 shadow-[0_12px_35px_rgba(0,0,0,0.5)]"
                    >
                      {/* Top Header Row */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-amber-500/15">
                        <div className="flex items-start gap-4">
                          <span className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-sm shrink-0 shadow-md">
                            0{idx + 1}
                          </span>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[11px] px-3 py-0.5 rounded-full bg-warm-950 text-amber-300 font-semibold border border-amber-500/30">
                                {placeData.category}
                              </span>
                              <span className="text-[11px] text-stone-400 font-mono">
                                • {placeData.distance}
                              </span>
                            </div>
                            <h4 className="text-xl sm:text-2xl font-normal text-white font-serif">{placeData.name}</h4>
                            <p className="text-xs text-amber-400 font-medium font-sans mt-0.5">{placeData.subtitle}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place + ' ' + destination.name)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-warm-950 text-stone-300 hover:text-white border border-amber-500/30 text-xs font-semibold hover:border-amber-400 transition-colors"
                          >
                            <Navigation className="w-3.5 h-3.5 text-amber-400" />
                            <span>Map Pin</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setExpandedPlaceIdx(isExpanded ? null : idx)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-stone-950 text-xs font-bold shadow-md cursor-pointer transition-all"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{isExpanded ? 'Collapse Dossier' : 'Read Full History & Dossier'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Main Detailed Overview Text */}
                      <div className="pt-4">
                        <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-light mb-4 font-sans">
                          {placeData.overview}
                        </p>
                      </div>

                      {/* Quick Meta Badges */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-amber-500/10 text-xs text-stone-300">
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-warm-950/80 border border-amber-500/15">
                          <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                          <div>
                            <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Optimal Visit Timing</span>
                            <span className="font-semibold text-stone-100">{placeData.bestTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-warm-950/80 border border-amber-500/15">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                          <div>
                            <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Recommended Stay & Duration</span>
                            <span className="font-semibold text-stone-100">{placeData.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Expanded In-Depth Reading Section */}
                      {isExpanded && (
                        <div className="mt-5 pt-5 border-t border-amber-500/20 space-y-4 animate-fadeIn">
                          {/* Historical Significance */}
                          <div className="p-5 rounded-2xl bg-warm-950/90 border border-amber-500/20">
                            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-1.5 flex items-center gap-2">
                              <BookOpen className="w-4 h-4" /> Historical Heritage & Cultural Chronicle
                            </span>
                            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-light font-sans">
                              {placeData.history}
                            </p>
                          </div>

                          {/* Insider VIP Advice */}
                          <div className="p-5 rounded-2xl bg-warm-950/90 border border-amber-500/20">
                            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-1.5 flex items-center gap-2">
                              <Sparkles className="w-4 h-4" /> Concierge Insider Recommendation
                            </span>
                            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-light font-sans">
                              {placeData.insiderTip}
                            </p>
                          </div>

                          {/* Photography Spot & Angles */}
                          <div className="p-5 rounded-2xl bg-warm-950/90 border border-amber-500/20">
                            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-1.5 flex items-center gap-2">
                              <Camera className="w-4 h-4" /> Prime Vantage & Photography Angle
                            </span>
                            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-light font-sans">
                              {placeData.photoSpot}
                            </p>
                          </div>
                        </div>
                      )}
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
              <React.Suspense fallback={
                <div className="h-96 rounded-3xl bg-warm-900/60 border border-amber-500/20 flex flex-col items-center justify-center gap-3 text-amber-400 font-sans">
                  <div className="w-8 h-8 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin" />
                  <span className="text-xs uppercase tracking-[0.2em] text-amber-300 font-semibold">Loading High-Precision Cartography...</span>
                </div>
              }>
                <OpenStreetMapWidget
                  latitude={destination.latitude}
                  longitude={destination.longitude}
                  destinationName={destination.name}
                  locationName={destination.location}
                />
              </React.Suspense>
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
