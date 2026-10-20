import React, { useState } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_PACKAGE, GET_MY_BOOKINGS } from '../apollo/queries';
import { ADD_VERIFIED_REVIEW } from '../apollo/mutations';
import { useAuth } from '../context/AuthContext';
import { DetailSkeleton } from '../components/SkeletonLoader';
import { TelemetryHUD } from '../components/TelemetryHUD';
import { getVerifiedDestinationAsset } from '../data/verifiedDestinationAssets';
import { getDestinationFallback, handleImageError } from '../utils/imageFallback';
import {
  Building, Calendar, Star, CheckCircle, Shield,
  ArrowRight, Users, Sparkles, MapPin, Lock, BedDouble, Crown, Check,
  Compass, Navigation, ExternalLink, Route, Footprints, Car, Eye,
  MessageSquare, CheckCircle2, ShieldCheck, AlertCircle, X, Send
} from 'lucide-react';

export const PackageDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, openAuthModal, user } = useAuth();

  const { data, loading, error, refetch: refetchPackage } = useQuery(GET_PACKAGE, {
    variables: { id },
    pollInterval: 10000,
    fetchPolicy: 'cache-and-network',
  });

  const { data: myBookingsData } = useQuery(GET_MY_BOOKINGS, {
    skip: !isAuthenticated,
  });

  const [addReviewMutation, { loading: submittingReview }] = useMutation(ADD_VERIFIED_REVIEW);

  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);

  // Review submission state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewBookingId, setReviewBookingId] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const pkg = data?.package;

  // Anti-fraud validation checks
  const isHotelManagerOfThis = user?.role === 'hotel_manager' && (user?.managedPackageId === pkg?.id || pkg?.managerEmail === user?.email);
  const eligibleBookings = myBookingsData?.myBookings?.filter(
    (b) => b.package?.id === pkg?.id && b.bookingStatus === 'confirmed'
  ) || [];

  const handleOpenReviewModal = () => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    if (isHotelManagerOfThis) {
      alert('Anti-Fraud Security Policy: Hotel managers are strictly forbidden from rating or reviewing their own property.');
      return;
    }
    if (eligibleBookings.length === 0) {
      alert('Verified Guest Review Only: You must have a confirmed reservation for this hotel to submit a verified rating.');
      return;
    }
    setReviewBookingId(eligibleBookings[0].id);
    setReviewError('');
    setReviewSuccess('');
    setShowReviewModal(true);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewBookingId) {
      setReviewError('Please select your verified booking stay.');
      return;
    }
    if (!reviewComment.trim()) {
      setReviewError('Please share your genuine experience.');
      return;
    }

    try {
      setReviewError('');
      await addReviewMutation({
        variables: {
          packageId: pkg.id,
          bookingId: reviewBookingId,
          rating: Number(reviewRating),
          title: reviewTitle.trim() || undefined,
          comment: reviewComment.trim(),
        },
      });
      setReviewSuccess('Thank you! Your verified guest review has been published.');
      await refetchPackage();
      setTimeout(() => {
        setShowReviewModal(false);
        setReviewSuccess('');
        setReviewComment('');
        setReviewTitle('');
      }, 2000);
    } catch (err) {
      setReviewError(err.message || 'Failed to submit review.');
    }
  };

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

  const slug = (pkg.destinationSlug || pkg.destination?.slug || pkg.packageName || '').toLowerCase();
  const verifiedAsset = getVerifiedDestinationAsset(slug);

  // Authenticated luxury room options strictly matching this hotel & destination
  const roomOptions = pkg.roomOptions?.length > 0 ? pkg.roomOptions.map((r, i) => {
    const fallbackRoom = verifiedAsset.rooms?.[i % (verifiedAsset.rooms?.length || 1)];
    return {
      ...r,
      image: r.image || fallbackRoom?.image || getDestinationFallback(slug, 'room', i),
      size: r.size || fallbackRoom?.size || '850 sq.ft',
      bed: r.bed || fallbackRoom?.bed || 'King Bed',
      description: r.description || fallbackRoom?.description || `Exquisite luxury accommodation at ${pkg.hotel || verifiedAsset.hotel?.name || 'the resort'}.`,
      features: r.features?.length > 0 ? r.features : (fallbackRoom?.features || ['Private Balcony', 'High-Speed Wi-Fi', 'Luxury Ensuite Bath']),
    };
  }) : (verifiedAsset.rooms && verifiedAsset.rooms.length > 0) ? verifiedAsset.rooms.map((r, i) => ({
    type: r.type,
    priceMultiplier: r.priceMultiplier || (i === 0 ? 1.0 : i === 1 ? 1.3 : 1.7),
    size: r.size,
    bed: r.bed,
    image: r.image,
    description: r.description,
    features: r.features || ['Private Balcony', 'High-Speed Wi-Fi', 'Luxury Ensuite Bath'],
  })) : [
    {
      type: 'Standard Luxury Room',
      priceMultiplier: 1.0,
      size: '650 sq.ft',
      bed: 'King Bed',
      image: getDestinationFallback(slug, 'room', 0),
      description: 'Elegantly appointed 5-star haven with artisanal linens, rain shower, and serene courtyard garden view.',
      features: ['Garden/Courtyard View', 'Free High-Speed Wi-Fi', 'Marble Bath & Rain Shower', 'Artisanal Breakfast']
    }
  ];

  const currentRoom = roomOptions[selectedRoomIndex] || roomOptions[0];
  const calculatedPrice = Math.round(pkg.price * (currentRoom?.priceMultiplier || 1.0));

  // Curated proximity & attractions organizer (strictly verified for this destination & hotel)
  const getNearbyAttractionsFromHotel = (currentPkg) => {
    const hotel = currentPkg?.hotel || 'Resort';
    const slug = (currentPkg?.destinationSlug || currentPkg?.destination?.slug || '').toLowerCase();
    const asset = getVerifiedDestinationAsset(slug);

    if (asset?.attractions && asset.attractions.length > 0) {
      return asset.attractions;
    }

    const cityDossiers = {
      paris: [
        {
          name: 'Place Vendôme High Jewelry Square',
          distanceKm: 0.3,
          distanceText: '300 m',
          transitTime: '4 min stroll',
          transitMode: 'walk',
          direction: 'Historic Square Entrance',
          description: 'Admire storied French haute joaillerie maisons, Napoleon’s monumental bronze column, and elegant 18th-century mansions. A timeless setting for an evening promenade directly outside the hotel.',
          image: 'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Jardin des Tuileries & Grand Palais',
          distanceKm: 0.7,
          distanceText: '700 m',
          transitTime: '9 min walk',
          transitMode: 'walk',
          direction: 'South toward the Seine',
          description: 'Stroll symmetrical French formal gardens between the Louvre and Place de la Concorde, view classical marble sculptures, and savor espresso by the tranquil central fountains.',
          image: 'https://images.unsplash.com/photo-1508050919630-b135583b398f?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Palais Garnier Opera House',
          distanceKm: 0.8,
          distanceText: '800 m',
          transitTime: '10 min walk',
          transitMode: 'walk',
          direction: 'North via Rue de la Paix',
          description: 'Marvel at the gilded Neo-Baroque grand staircase, Marc Chagall’s painted ceiling, and ornate private theater loges. Book a VIP after-hours tour or attend an evening ballet.',
          image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Louvre Museum & Glass Pyramid',
          distanceKm: 1.2,
          distanceText: '1.2 km',
          transitTime: '15 min walk',
          transitMode: 'walk',
          direction: 'South-East along Rue Saint-Honoré',
          description: 'Explore the world’s most celebrated art collection, view the Mona Lisa and Winged Victory of Samothrace, and photograph golden twilight reflections across the iconic glass pyramid.',
          image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Musée d Orsay Impressionist Gallery',
          distanceKm: 1.8,
          distanceText: '1.8 km',
          transitTime: '7 min drive',
          transitMode: 'drive',
          direction: 'South across Pont Royal Bridge',
          description: 'Set within an opulent Beaux-Arts train station, behold masterpieces by Monet, Van Gogh, and Cézanne. Look through the monumental giant clock face overlooking the Seine river.',
          image: 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Notre-Dame Cathedral & Île de la Cité',
          distanceKm: 2.6,
          distanceText: '2.6 km',
          transitTime: '12 min drive',
          transitMode: 'drive',
          direction: 'East along the Left Bank Quays',
          description: 'Stand before the iconic Gothic twin towers and restored flying buttresses, explore the birthplace of medieval Paris, and browse historic bouquiniste bookstalls by the water.',
          image: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Arc de Triomphe & Champs-Élysées',
          distanceKm: 2.9,
          distanceText: '2.9 km',
          transitTime: '12 min drive',
          transitMode: 'drive',
          direction: 'West along Avenue des Champs-Élysées',
          description: 'Climb to the rooftop observation terrace for sweeping star-pattern avenue vistas, honor the Tomb of the Unknown Soldier, and browse flagship luxury haute couture maisons.',
          image: 'https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Eiffel Tower & Champ de Mars',
          distanceKm: 3.8,
          distanceText: '3.8 km',
          transitTime: '15 min drive',
          transitMode: 'drive',
          direction: 'South-West via Quai Branly',
          description: 'Ascend to the summit observation deck for 360-degree Parisian horizons, sip vintage champagne in the clouds, and witness the tower burst into 20,000 sparkling golden strobe lights.',
          image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Montmartre & Sacré-Cœur Basilica',
          distanceKm: 4.1,
          distanceText: '4.1 km',
          transitTime: '18 min drive',
          transitMode: 'drive',
          direction: 'North toward the artists’ hilltop',
          description: 'Ascend the historic cobblestone hills of the bohemian 18th arrondissement, receive custom pastel portraits in Place du Tertre, and view panoramic sunrises from the basilica steps.',
          image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Palace of Versailles Hall of Mirrors',
          distanceKm: 21.5,
          distanceText: '21.5 km',
          transitTime: '35 min chauffeur drive',
          transitMode: 'drive',
          direction: 'South-West regional excursion',
          description: 'Walk through the 357-mirror gilded Galerie des Glaces where world treaties were signed, explore the Grand Trianon, and witness majestic fountain spectacles across royal parklands.',
          image: 'https://images.unsplash.com/photo-1583344600109-158a129ef66a?auto=format&fit=crop&w=800&q=80',
        }
      ],
      maldives: [
        {
          name: 'House Reef Coral Gardens',
          distanceKm: 0.2,
          distanceText: '200 m',
          transitTime: '2 min swim / paddle',
          transitMode: 'walk',
          direction: 'Direct Lagoon Stairs',
          description: 'Step directly from your overwater villa stairs into crystal-clear turquoise waters teeming with hawksbill sea turtles, vibrant clownfish colonies, and fluorescent table corals.',
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Banana Reef Marine Sanctuary',
          distanceKm: 1.5,
          distanceText: '1.5 km',
          transitTime: '8 min private speedboat',
          transitMode: 'drive',
          direction: 'North-East Lagoon Channel',
          description: 'Dive into the Maldives’ premier protected marine sanctuary, swim through submerged caves and arches, and drift alongside schools of bannerfish and giant reef trevallies.',
          image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Manta Point Diving Lagoon',
          distanceKm: 3.8,
          distanceText: '3.8 km',
          transitTime: '15 min traditional dhoni',
          transitMode: 'drive',
          direction: 'Outer Atoll Barrier Edge',
          description: 'Witness majestic ocean mantas glide effortlessly through natural coral cleaning stations. Snorkel alongside resident marine biologists in calm, sunlit turquoise depths.',
          image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Vaadhoo Glowing Bioluminescent Beach',
          distanceKm: 12.0,
          distanceText: '12 km',
          transitTime: '25 min sunset catamaran',
          transitMode: 'drive',
          direction: 'South-West Outer Islet',
          description: 'Experience the otherworldly "Sea of Stars" where nocturnal phytoplankton glow electric blue with every lap of the waves under starry equatorial night skies.',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Baa Atoll UNESCO Biosphere Reserve',
          distanceKm: 34.0,
          distanceText: '34 km',
          transitTime: '30 min scenic seaplane',
          transitMode: 'drive',
          direction: 'North-West Atoll Ring',
          description: 'Fly via twin-otter seaplane to Hanifaru Bay to snorkel amidst mass feeding aggregations of up to 100 gentle manta rays and whale sharks in protected azure waters.',
          image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80',
        }
      ],
      switzerland: [
        {
          name: 'Alpine Village Promenade & Boutiques',
          distanceKm: 0.4,
          distanceText: '400 m',
          transitTime: '5 min stroll',
          transitMode: 'walk',
          direction: 'Village Core Promenade',
          description: 'Browse luxury Swiss watch boutiques and artisanal chocolatier ateliers along cobblestone alpine lanes, framed by historic timber chalets and panoramic snowy peaks.',
          image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Lake Lucerne Steamer Pier & Mirador',
          distanceKm: 1.5,
          distanceText: '1.5 km',
          transitTime: '8 min walk / shuttle',
          transitMode: 'walk',
          direction: 'Lakeside Waterfront Pier',
          description: 'Board an antique paddle steamer to glide across mirror-calm turquoise glacial waters, passing sheer forested cliffs and historical Swiss Confederation landmarks.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Harder Kulm Two-Lakes Viewpoint',
          distanceKm: 3.2,
          distanceText: '3.2 km',
          transitTime: '12 min funicular rail',
          transitMode: 'drive',
          direction: 'North Mountain Ridge',
          description: 'Ride the historic funicular up to the two-lakes glass bridge suspended over 1,300 meters, taking in panoramic views of the Eiger, Mönch, and Jungfrau peaks.',
          image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Lauterbrunnen Valley of 72 Waterfalls',
          distanceKm: 12.5,
          distanceText: '12.5 km',
          transitTime: '18 min scenic train',
          transitMode: 'drive',
          direction: 'South Valley Gateway',
          description: 'Walk behind the roaring 300-meter Staubbach Falls, explore the subterranean Trümmelbach glacial canyon chutes, and admire fairytale alpine meadows.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Jungfraujoch Top of Europe (3,454m)',
          distanceKm: 28.0,
          distanceText: '28 km',
          transitTime: '45 min Eiger Express & Rail',
          transitMode: 'drive',
          direction: 'Glacial Alpine Summit',
          description: 'Ascend to Europe’s highest railway terminal, walk sculpted sapphire tunnels in the Ice Palace, and step directly onto the monumental Great Aletsch Glacier.',
          image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
        }
      ],
      'amalfi-coast': [
        {
          name: 'Positano Spiaggia Grande Beach',
          distanceKm: 0.4,
          distanceText: '400 m',
          transitTime: '6 min walk down scenic steps',
          transitMode: 'walk',
          direction: 'Downhill Shoreline Path',
          description: 'Relax on private beach club sun loungers beneath striped umbrellas, sip chilled Aperol spritzes, and capture the iconic pastel villas climbing vertical cliffs above.',
          image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Church of Santa Maria Assunta & Cloister',
          distanceKm: 0.6,
          distanceText: '600 m',
          transitTime: '8 min stroll',
          transitMode: 'walk',
          direction: 'Village Center Square',
          description: 'Marvel at the glistening majolica-tiled dome, view the sacred 12th-century Byzantine Black Madonna icon, and browse artisanal linen shops along winding stairways.',
          image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Grotta dello Smeraldo (Emerald Grotto)',
          distanceKm: 7.2,
          distanceText: '7.2 km',
          transitTime: '15 min coastal boat / drive',
          transitMode: 'drive',
          direction: 'East along Cliff Highway',
          description: 'Enter a flooded sea cavern where natural underwater sunlight illuminates the water with an intense glowing emerald luminescence among stalactites.',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Amalfi Cathedral & Cloister of Paradise',
          distanceKm: 14.5,
          distanceText: '14.5 km',
          transitTime: '25 min coastal cruise / drive',
          transitMode: 'drive',
          direction: 'East toward Amalfi Harbor',
          description: 'Climb the monumental 62 steps to the Arab-Norman cathedral, tour the serene 13th-century Moorish cloister, and taste artisanal lemon gelato under cliffside pergolas.',
          image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Villa Cimbrone Infinity Terrace (Ravello)',
          distanceKm: 19.8,
          distanceText: '19.8 km',
          transitTime: '35 min panoramic drive',
          transitMode: 'drive',
          direction: 'High-Altitude Mountain Terrace',
          description: 'Stand atop the world-famous "Terrace of Infinity" adorned with marble busts looking out over the endless Mediterranean, surrounded by lush botanical cliffside gardens.',
          image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Capri Island & Faraglioni Sea Stacks',
          distanceKm: 24.0,
          distanceText: '24 km',
          transitTime: '35 min private Riva yacht',
          transitMode: 'drive',
          direction: 'West across the Gulf',
          description: 'Charter a private mahogany yacht to cruise through the iconic Faraglioni sea arch, swim in turquoise sea grottos, and dine in Capri’s glamorous Piazzetta.',
          image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80',
        }
      ],
      ladakh: [
        {
          name: 'Leh Old Town & Palace Heritage',
          distanceKm: 0.8,
          distanceText: '800 m',
          transitTime: '10 min walk',
          transitMode: 'walk',
          direction: 'North uphill toward Citadel',
          description: 'Explore the 17th-century nine-story Tibetan royal palace, marvel at historic royal Buddhist mural fragments, and gaze across the snow-capped Stok Kangri range.',
          image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Shanti Stupa Sunset Mirador',
          distanceKm: 2.5,
          distanceText: '2.5 km',
          transitTime: '8 min drive',
          transitMode: 'drive',
          direction: 'Changspa Hilltop',
          description: 'Climb the ceremonial stairs to the serene white-domed peace pagoda, turn golden prayer wheels, and experience a breathtaking golden-hour sunset over the Indus Valley.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Spituk Monastery & Indus Confluence',
          distanceKm: 8.2,
          distanceText: '8.2 km',
          transitTime: '15 min drive',
          transitMode: 'drive',
          direction: 'South-West River Highway',
          description: 'Visit the 11th-century cliff-top monastery overlooking the blue Indus River, view ancient giant mask collections, and receive blessings inside the sacred Mahakal shrine.',
          image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Thiksey Monastery Tiered Gompa',
          distanceKm: 18.5,
          distanceText: '18.5 km',
          transitTime: '25 min drive',
          transitMode: 'drive',
          direction: 'East along Indus Highway',
          description: 'Marvel at the 12-story whitewashed monastery resembling Lhasa’s Potala Palace, attend 6:30 AM morning monk chanting rituals, and gaze upon the two-story Maitreya Buddha.',
          image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Khardung La World’s Highest Mountain Pass',
          distanceKm: 39.0,
          distanceText: '39 km',
          transitTime: '60 min mountain ascent',
          transitMode: 'drive',
          direction: 'North High Mountain Pass',
          description: 'Drive along thrilling mountain switchbacks up to 17,982 feet altitude, pose with iconic summit markers surrounded by prayer flags, and sip hot Himalayan herbal tea.',
          image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
        }
      ],
      bali: [
        {
          name: 'Sacred Monkey Forest Sanctuary',
          distanceKm: 1.1,
          distanceText: '1.1 km',
          transitTime: '12 min walk',
          transitMode: 'walk',
          direction: 'South via Monkey Forest Road',
          description: 'Walk shaded stone paths beneath towering ancient banyan trees, observe Balinese long-tailed macaques, and discover a sacred 14th-century moss-covered spring temple.',
          image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Campuhan Ridge Sunset Trail',
          distanceKm: 2.4,
          distanceText: '2.4 km',
          transitTime: '8 min drive / walk',
          transitMode: 'drive',
          direction: 'North-West River Valley',
          description: 'Trek along a gentle hilltop ridge flanked by lush tropical river valleys, enjoy cooling breezes, and capture breathtaking photos of endless coconut palm canopies.',
          image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Tegallalang Stepped Rice Terraces',
          distanceKm: 9.8,
          distanceText: '9.8 km',
          transitTime: '20 min drive',
          transitMode: 'drive',
          direction: 'North Jungle Highway',
          description: 'Walk through UNESCO-recognized ancient Subak irrigation rice paddies, soar above the emerald jungle on giant cliffside swings, and savor organic Luwak coffee.',
          image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Tirta Empul Holy Water Temple',
          distanceKm: 15.2,
          distanceText: '15.2 km',
          transitTime: '28 min drive',
          transitMode: 'drive',
          direction: 'North-East Sacred Valley',
          description: 'Participate in a traditional Hindu Melukat purification ritual in holy mountain spring baths, admire intricate stone shrines, and witness centuries-old Balinese customs.',
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        },
        {
          name: 'Mount Batur Sunrise Caldera',
          distanceKm: 34.0,
          distanceText: '34 km',
          transitTime: '55 min 4x4 Jeep Safari',
          transitMode: 'drive',
          direction: 'North Volcanic Crater',
          description: 'Ascend the volcanic crater rim before dawn to witness a magical sunrise above cloud inversions, see natural volcanic steam vents, and bathe in lakeside hot springs.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        }
      ]
    };

    if (cityDossiers[slug]) {
      return cityDossiers[slug];
    }

    // Dynamic fallback for any other destination: organized strictly near to far
    const places = currentPkg?.destination?.places?.length > 0
      ? currentPkg.destination.places
      : [
          'Historic Old Town & Palace Square',
          'Sovereign Grand Mirador & Viewpoint',
          'Sacred Temple & Spiritual Sanctuary',
          'Coastal or Mountain Waterfront Promenade',
          'National Cultural Quarter & Museum',
          'Grand Regional Day Excursion'
        ];

    const sampleImages = [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80'
    ];

    const directionsList = [
      'Immediate Promenade Walk',
      'North-East Historic Center',
      'East along Waterfront Avenue',
      'South Scenic Hilltop',
      'West Heritage Boulevard',
      'Outer Regional Excursion Route'
    ];

    return places.slice(0, 6).map((placeName, index) => {
      const distanceKm = Number((index === 0 ? 0.5 : index === 1 ? 1.2 : index === 2 ? 3.5 : index === 3 ? 7.8 : index === 4 ? 16.0 : 28.5).toFixed(1));
      const isWalking = distanceKm < 1.6;
      return {
        name: placeName,
        distanceKm,
        distanceText: isWalking ? `${Math.round(distanceKm * 1000)} m` : `${distanceKm} km`,
        transitTime: isWalking ? `${Math.round(distanceKm * 12)} min walk` : `${Math.round(distanceKm * 1.5 + 5)} min drive`,
        transitMode: isWalking ? 'walk' : 'drive',
        direction: directionsList[index % directionsList.length],
        description: `Explore iconic architecture and scenic vistas at ${placeName}. Enjoy guided cultural walks, capture panoramic photographs, and savor authentic regional specialties nearby.`,
        image: getDestinationFallback(slug, 'attraction', index)
      };
    });
  };

  const nearbyAttractions = getNearbyAttractionsFromHotel(pkg);

  const handleBookNow = () => {
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');
    const guests = searchParams.get('guests');
    const rooms = searchParams.get('rooms');

    let bookingUrl = `/book/${pkg.id}?roomType=${encodeURIComponent(currentRoom.type)}&price=${calculatedPrice}`;
    if (checkIn) bookingUrl += `&checkIn=${encodeURIComponent(checkIn)}`;
    if (checkOut) bookingUrl += `&checkOut=${encodeURIComponent(checkOut)}`;
    if (guests) bookingUrl += `&guests=${encodeURIComponent(guests)}`;
    if (rooms) bookingUrl += `&rooms=${encodeURIComponent(rooms)}`;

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
    <div className="min-h-screen pt-28 pb-36 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-warm-950 text-stone-100 font-sans">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-stone-400 mb-6 font-sans">
        <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/packages" className="hover:text-amber-400 transition-colors">Packages</Link>
        <span>/</span>
        <span className="text-amber-300 font-semibold truncate font-serif">{pkg.packageName}</span>
      </div>

      {/* Haute Horlogerie Telemetry HUD Bar */}
      <TelemetryHUD
        destinationName={pkg.packageName}
        location={pkg.hotel}
        coords={pkg.destination?.name || pkg.destinationSlug}
      />

      <div className="space-y-10">
        {/* Main Cover Image */}
          <div className="relative h-96 sm:h-[450px] rounded-3xl overflow-hidden bg-warm-900 border border-amber-500/25 shadow-2xl">
            <img
              src={pkg.images?.[0] || verifiedAsset.heroImage || getDestinationFallback(slug, 'hero')}
              alt={pkg.packageName}
              onError={(e) => {
                handleImageError(e, verifiedAsset.heroImage || getDestinationFallback(slug, 'hero'));
              }}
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
              <h1 className="text-2xl sm:text-4xl font-normal text-stone-100 tracking-tight drop-shadow-md font-cinzel">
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
              <span className="text-xs px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-300 font-semibold border border-amber-500/30 font-sans self-start sm:self-auto flex items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5" /> Suite Category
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
                          onError={(e) => {
                            handleImageError(e, getDestinationFallback(slug, 'room', idx));
                          }}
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
                        <h4 className="font-normal text-base text-stone-100 mb-1 font-cinzel tracking-wide">{room.type}</h4>
                        <p className="text-xs text-stone-300 font-sans font-light leading-relaxed mb-3 line-clamp-2">
                          {room.description}
                        </p>

                        <div className="text-xl font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-cinzel mb-4">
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

                    <div className="p-4 pt-0 font-sans">
                      <div className={`shimmer-sweep py-2.5 text-center rounded-xl text-xs font-semibold tracking-wider uppercase transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-stone-950 font-bold shadow-md shadow-amber-500/30'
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

          {/* CURATED SIGHTS & EXCURSIONS FROM HOTEL (ORDERED CLOSEST TO FURTHEST) */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-xl backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-amber-500/15">
              <div>
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest font-sans mb-1">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Proximity & Excursions Dossier</span>
                </div>
                <h3 className="text-2xl font-bold text-stone-100">
                  Curated Sights & Activities Near {pkg.hotel}
                </h3>
                <p className="text-xs text-stone-400 mt-1 font-sans">
                  Arranged from immediate walking distance to regional day excursions, with authentic sights, things to do, and navigation.
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto font-sans">
                <span className="text-[11px] px-3.5 py-1.5 rounded-full bg-warm-950 border border-amber-500/30 text-amber-300 font-medium flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-amber-400" /> Ordered Near to Far
                </span>
              </div>
            </div>

            {/* List of Attractions from Closest to Furthest */}
            <div className="space-y-4">
              {nearbyAttractions.map((spot, sIdx) => {
                const isWalking = spot.distanceKm < 1.6;
                const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(pkg.hotel)}&destination=${encodeURIComponent(spot.name)}`;

                return (
                  <div
                    key={sIdx}
                    className="p-5 rounded-2xl bg-warm-950/80 border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 hover:bg-warm-900/40 group flex flex-col md:flex-row gap-5 items-start"
                  >
                    {/* Spot Image */}
                    <div className="relative w-full md:w-48 h-40 rounded-2xl overflow-hidden bg-warm-900 shrink-0">
                      <img
                        src={spot.image}
                        alt={spot.name}
                        onError={(e) => {
                          handleImageError(e, getDestinationFallback(slug, 'attraction', index));
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-warm-950/90 via-transparent to-transparent" />
                      
                      <div className="absolute top-2.5 left-2.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider font-sans border shadow-md flex items-center gap-1 backdrop-blur-sm ${
                          isWalking
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/40'
                            : spot.distanceKm < 10
                            ? 'bg-amber-950/90 text-amber-300 border-amber-500/40'
                            : 'bg-indigo-950/90 text-indigo-300 border-indigo-500/40'
                        }`}>
                          {isWalking ? <Footprints className="w-3 h-3" /> : <Car className="w-3 h-3" />}
                          {isWalking ? 'Walking Distance' : spot.distanceKm < 10 ? 'Short Transit' : 'Day Excursion'}
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-sans">
                        <span className="px-2.5 py-0.5 rounded bg-warm-950/90 text-amber-300 font-bold border border-amber-500/30">
                          {spot.distanceText}
                        </span>
                        <span className="text-[10px] text-stone-300 font-light px-2 py-0.5 rounded bg-warm-950/80">
                          {spot.transitTime}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between h-full w-full">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h4 className="text-base sm:text-lg font-bold text-stone-100 group-hover:text-amber-300 transition-colors font-serif">
                            {spot.name}
                          </h4>
                          <span className="text-[11px] text-amber-400 font-mono flex items-center gap-1 bg-warm-950/80 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                            <Compass className="w-3 h-3 text-amber-400" /> {spot.direction}
                          </span>
                        </div>

                        {/* What to see & do: max 3 lines as strictly requested */}
                        <p className="text-xs text-stone-300 font-sans font-light leading-relaxed line-clamp-3 mb-4">
                          <strong className="text-amber-200 font-medium">What to see & do: </strong>
                          {spot.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-amber-500/15 text-xs font-sans">
                        <span className="text-[11px] text-stone-400">
                          Departure from <span className="text-stone-200 font-medium">{pkg.hotel}</span>
                        </span>
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-warm-900 hover:bg-amber-500/20 text-amber-300 hover:text-white border border-amber-500/30 hover:border-amber-400 text-xs font-semibold transition-all shadow-sm"
                        >
                          <span>Get Route on Google Maps</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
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

          {/* VERIFIED GUEST REVIEWS & HOTEL MANAGEMENT DIALOGUE */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-xl backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-amber-500/15">
              <div>
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest font-sans mb-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>Verified Guest Reviews</span>
                </div>
                <h3 className="text-2xl font-bold text-stone-100">
                  Guest Stays at {pkg.hotel}
                </h3>
                <p className="text-xs text-stone-400 mt-1 font-sans">
                  Average Rating: <b className="text-amber-300 font-mono text-sm">{pkg.rating ? pkg.rating.toFixed(1) : '5.0'} / 5.0</b> • {pkg.reviews?.length || 0} Verified Guest Experiences
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleOpenReviewModal}
                  className="px-5 py-2.5 rounded-full bg-warm-900 hover:bg-amber-500/20 text-amber-300 hover:text-white border border-amber-500/30 hover:border-amber-400 text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer font-sans"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Write a Verified Review</span>
                </button>
              </div>
            </div>

            {/* List of Reviews */}
            {(!pkg.reviews || pkg.reviews.length === 0) ? (
              <div className="p-8 text-center rounded-2xl bg-warm-950/60 border border-amber-500/15 font-sans">
                <Star className="w-8 h-8 text-stone-600 mx-auto mb-2" />
                <p className="text-xs text-stone-400">
                  Be the first verified guest to review your stay at {pkg.hotel}.
                </p>
              </div>
            ) : (
              <div className="space-y-4 font-sans">
                {pkg.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-5 rounded-2xl bg-warm-950/80 border border-amber-500/20 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-700 text-stone-950 font-bold text-xs flex items-center justify-center font-serif">
                          {rev.user?.name?.charAt(0) || 'G'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-stone-100 text-sm font-serif">
                              {rev.user?.name || 'Verified Traveler'}
                            </span>
                            {rev.isVerifiedStay && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3" />
                                Verified Stay
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center text-amber-400">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-3.5 h-3.5 ${
                              idx < rev.rating ? 'fill-amber-400' : 'text-stone-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {rev.reviewTitle && (
                      <h4 className="font-bold text-stone-200 text-sm font-serif">
                        "{rev.reviewTitle}"
                      </h4>
                    )}

                    <p className="text-xs text-stone-300 font-light leading-relaxed font-serif">
                      "{rev.comment}"
                    </p>

                    {/* Official Hotel Reply */}
                    {rev.hotelReply?.comment && (
                      <div className="mt-2 p-3 rounded-xl bg-warm-900/90 border border-amber-500/20 text-xs text-stone-300">
                        <div className="flex items-center gap-1.5 font-bold text-amber-400 text-[11px] mb-1">
                          <Building className="w-3.5 h-3.5" />
                          <span>Official Reply from {pkg.hotel} Management:</span>
                        </div>
                        <p className="italic font-serif">"{rev.hotelReply.comment}"</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* GRAND ANCHORED RESERVATION SUITE */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-warm-900/95 to-warm-950/98 border border-amber-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase font-sans">
                    Reservation Dossier & Confirmation
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                    VIP Confirmed
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
                  {pkg.packageName}
                </h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-amber-500/15 text-xs font-sans">
                  <div>
                    <span className="text-stone-400 block text-[11px]">Selected Suite</span>
                    <span className="font-semibold text-amber-300 font-serif text-sm truncate block">{currentRoom.type}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[11px]">Duration</span>
                    <span className="font-semibold text-stone-100 text-sm block">{pkg.days}D / {pkg.nights}N</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[11px]">Destination</span>
                    <span className="font-semibold text-stone-100 text-sm block">{pkg.destination?.name || pkg.destinationSlug}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[11px]">Resort</span>
                    <span className="font-semibold text-stone-100 text-sm truncate block">{pkg.hotel}</span>
                  </div>
                </div>
              </div>

              {/* Right Booking Action */}
              <div className="lg:col-span-5 flex flex-col justify-center lg:items-end lg:border-l border-amber-500/15 lg:pl-8 space-y-4">
                <div>
                  <span className="text-xs text-stone-400 block lg:text-right font-sans">Total All-Inclusive Investment</span>
                  <div className="flex items-baseline gap-2 lg:justify-end">
                    <span className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
                      ₹{calculatedPrice.toLocaleString()}
                    </span>
                    <span className="text-xs text-stone-400 font-sans">/ package</span>
                  </div>
                </div>

                <button
                  onClick={handleBookNow}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 text-sm font-bold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 cursor-pointer hover:scale-[1.02] transition-all font-sans"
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

                <p className="text-[11px] text-stone-400 flex items-center gap-1.5 font-medium font-sans lg:justify-end">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Instant confirmation with digital tax invoice</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FIXED DOCKED BOTTOM BOOKING BAR */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-warm-950/95 backdrop-blur-xl border-t border-amber-500/30 px-4 sm:px-8 py-3.5 shadow-[0_-10px_35px_rgba(0,0,0,0.85)]">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 font-sans">
            <div className="flex items-center gap-4 truncate">
              <div className="hidden sm:block">
                <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-widest block font-mono">Selected Suite</span>
                <span className="text-sm font-bold text-stone-100 font-serif truncate block">{currentRoom.type}</span>
              </div>
              <div className="h-7 w-[1px] bg-amber-500/20 hidden sm:block" />
              <div>
                <span className="text-xs text-stone-400 block sm:inline mr-2">Total Package:</span>
                <span className="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
                  ₹{calculatedPrice.toLocaleString()}
                </span>
                <span className="text-[10px] text-stone-400 ml-1">/ all-inclusive</span>
              </div>
            </div>

            <button
              onClick={handleBookNow}
              className="shimmer-sweep px-7 py-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_30px_rgba(245,158,11,0.4)] cursor-pointer hover:scale-105 transition-all shrink-0 font-sans"
            >
              {isAuthenticated ? (
                <>
                  <span>Proceed to Reservation</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Sign In & Book</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* VERIFIED GUEST REVIEW SUBMISSION MODAL */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in">
            <div className="relative w-full max-w-lg bg-warm-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl font-serif text-stone-100">
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-stone-400 hover:text-stone-100 hover:bg-warm-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2 font-sans">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                  ✓ Verified Stay Required
                </span>
              </div>

              <h3 className="text-xl font-bold mb-1">Review Your Stay at {pkg.hotel}</h3>
              <p className="text-xs text-stone-400 mb-4 font-sans">
                Share your genuine feedback with future luxury travelers. Anti-fraud security verifies your completed booking reference.
              </p>

              {reviewSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-sans flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>{reviewSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4 font-sans">
                  {reviewError && (
                    <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                      <span>{reviewError}</span>
                    </div>
                  )}

                  {/* Booking Stay Selection */}
                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Select Your Confirmed Reservation Stay *
                    </label>
                    <select
                      value={reviewBookingId}
                      onChange={(e) => setReviewBookingId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-warm-900 border border-amber-500/30 text-stone-100 text-xs focus:outline-none focus:border-amber-400"
                      required
                    >
                      {eligibleBookings.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.bookingReference || b.id} — Checked In: {b.checkIn} ({b.roomType || 'Suite'})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Rating Stars */}
                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Rating (1 to 5 Stars) *
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-1 cursor-pointer focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 transition-all ${
                              star <= reviewRating
                                ? 'fill-amber-400 text-amber-400 scale-110'
                                : 'text-stone-700 hover:text-stone-500'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-amber-300 ml-2 font-serif">
                        {reviewRating} Stars
                      </span>
                    </div>
                  </div>

                  {/* Review Title */}
                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Review Headline (Optional)
                    </label>
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="e.g. Unparalleled Maldives sunset villa experience"
                      className="w-full px-3 py-2.5 rounded-xl bg-warm-900 border border-amber-500/30 text-stone-100 text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Detailed Comment */}
                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Detailed Review *
                    </label>
                    <textarea
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Describe the hospitality, culinary excellence, room acoustics, view, or butler attention..."
                      className="w-full px-3 py-2.5 rounded-xl bg-warm-900 border border-amber-500/30 text-stone-100 text-xs focus:outline-none focus:border-amber-400 resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50"
                  >
                    {submittingReview ? (
                      <>
                        <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                        <span>Submitting Verified Review...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Publish Verified Review</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };
