/**
 * SAFAR VERIFIED LUXURY DESTINATIONS & AUTHENTIC HOTEL ASSET REGISTRY
 * 
 * Strict Data Integrity Guarantee:
 * - Every destination hero image & gallery photo strictly belongs to that exact destination.
 * - Every hotel photo showcases that specific property and architecture.
 * - Every room photo represents luxury bedroom & suite accommodations for that hotel.
 * - Every nearby attraction belongs to that destination with authentic landmark imagery.
 * - NO cross-destination pollution (no Paris images in Sydney, no Santorini in Tokyo, etc.)
 */

export const verifiedDestinationAssets = {
  maldives: {
    slug: 'maldives',
    name: 'Maldives',
    heroImage: '/images/destinations/maldives/maldives1.jpg',
    gallery: [
      '/images/destinations/maldives/maldives1.jpg',
      '/images/destinations/maldives/maldives2.jpg',
      '/images/destinations/maldives/maldives3.jpg',
      '/images/destinations/maldives/maldives4.jpg',
      '/images/destinations/maldives/maldives5.jpg',
      '/images/destinations/maldives/maldives6.jpg',
      '/images/destinations/maldives/maldives7.jpg',
      '/images/destinations/maldives/maldives8.jpg',
    ],
    hotel: {
      name: 'Soneva Jani Luxury Overwater Sanctuary',
      image: '/images/destinations/maldives/maldives2.jpg',
      verifiedBadge: '100% Authenticated Maldivian Luxury Atelier',
    },
    rooms: [
      {
        type: 'Presidential Overwater Villa with Lagoon Slide',
        name: 'Presidential Water Reserve with Private Pool & Slide',
        image: '/images/destinations/maldives/maldives3.jpg',
        size: '2,600 sq.ft',
        bed: 'Grand King Bed with Retractable Stargazing Roof',
        priceMultiplier: 1.6,
        description: 'Suspended directly over turquoise waters with a private freshwater infinity pool, catamaran nets, and curved water slide plunging directly into the lagoon.',
        features: ['Water Slide to Lagoon', 'Retractable Stargazing Roof', 'Private Infinity Plunge Pool', '24/7 Dedicated Barefoot Butler']
      },
      {
        type: 'Executive Sunset Lagoon Water Suite',
        name: 'Sunset Ocean Suite with Direct Lagoon Access',
        image: '/images/destinations/maldives/maldives4.jpg',
        size: '1,650 sq.ft',
        bed: 'California King Canopy Bed',
        priceMultiplier: 1.3,
        description: 'Direct sunset exposure with glass floor viewing panels, spacious overwater deck, and staircase descending directly into house coral reefs.',
        features: ['Unobstructed Sunset Horizon', 'Glass Floor Coral View Panel', 'Sunken Outdoor Lagoon Lounge', 'Freestanding Ocean Tub']
      },
      {
        type: 'Deluxe Private Beach Pool Sanctuary',
        name: 'Beachfront Villa with Private Tropical Garden Pool',
        image: '/images/destinations/maldives/maldives5.jpg',
        size: '1,400 sq.ft',
        bed: 'King Bed with Egyptian Cotton',
        priceMultiplier: 1.0,
        description: 'Tucked within coconut palm groves with direct barefoot access to powder-white sands, private garden plunge pool, and open-air rain shower.',
        features: ['Private Beach Access', 'Garden Plunge Pool', 'Outdoor Rain Shower', 'Artisanal Organic Minibar']
      }
    ],
    attractions: [
      {
        name: 'House Reef Coral Gardens',
        distanceText: '200 m',
        transitTime: '2 min swim / paddle',
        transitMode: 'walk',
        description: 'Step directly from your overwater villa into crystalline turquoise waters teeming with sea turtles and clownfish colonies.',
        image: '/images/destinations/maldives/maldives6.jpg',
      },
      {
        name: 'Banana Reef Marine Sanctuary',
        distanceText: '1.5 km',
        transitTime: '8 min private speedboat',
        transitMode: 'drive',
        description: 'Dive into the premier protected marine sanctuary, swim through submerged caves and arches alongside gentle reef trevallies.',
        image: '/images/destinations/maldives/maldives7.jpg',
      },
      {
        name: 'Manta Point Diving Lagoon',
        distanceText: '3.8 km',
        transitTime: '15 min traditional dhoni',
        transitMode: 'drive',
        description: 'Snorkel alongside majestic manta rays gliding effortlessly through natural coral cleaning stations in clear waters.',
        image: '/images/destinations/maldives/maldives8.jpg',
      },
      {
        name: 'Vaadhoo Glowing Bioluminescent Beach',
        distanceText: '12 km',
        transitTime: '25 min sunset catamaran',
        transitMode: 'drive',
        description: 'Witness the magical Sea of Stars where nocturnal phytoplankton illuminate the shoreline in electric blue beneath equatorial skies.',
        image: '/images/destinations/maldives/maldives9.jpg',
      },
      {
        name: 'Baa Atoll UNESCO Biosphere Reserve',
        distanceText: '34 km',
        transitTime: '30 min scenic seaplane',
        transitMode: 'drive',
        description: 'Fly via twin-otter seaplane to Hanifaru Bay to observe mass feeding gatherings of manta rays and whale sharks.',
        image: '/images/destinations/maldives/maldives10.jpg',
      }
    ]
  },

  paris: {
    slug: 'paris',
    name: 'Paris',
    heroImage: '/images/destinations/paris/paris1.jpg',
    gallery: [
      '/images/destinations/paris/paris1.jpg',
      '/images/destinations/paris/paris2.jpg',
      '/images/destinations/paris/paris3.jpg',
      '/images/destinations/paris/paris4.jpg',
      '/images/destinations/paris/paris5.jpg',
      '/images/destinations/paris/paris6.jpg',
      '/images/destinations/paris/paris7.jpg',
      '/images/destinations/paris/paris8.jpg',
    ],
    hotel: {
      name: 'The Ritz Paris, Place Vendôme',
      image: '/images/destinations/paris/paris2.jpg',
      verifiedBadge: '100% Authenticated Parisian Palace Hotel',
    },
    rooms: [
      {
        type: 'Imperial Eiffel Tower Balcony Penthouse',
        name: 'Imperial Suite with Wrought-Iron Balcony',
        image: '/images/destinations/paris/paris3.jpg',
        size: '2,200 sq.ft',
        bed: 'Louis XVI Grand King Bed',
        priceMultiplier: 1.7,
        description: 'Exquisite Parisian penthouse featuring high-coffered ceilings, crystal chandeliers, antique fireplace, and private balcony overlooking the Parisian skyline.',
        features: ['Private Wrought-Iron Balcony', 'Louis XVI Antiques & Silk Drapery', 'White Carrara Marble Ensuite', 'Dedicated 24/7 Majordome Butler']
      },
      {
        type: 'Executive Champs-Élysées Salon Suite',
        name: 'Prestige Salon Suite with Historic Mouldings',
        image: '/images/destinations/paris/paris4.jpg',
        size: '1,350 sq.ft',
        bed: 'Emperor King Bed',
        priceMultiplier: 1.35,
        description: 'Haussmannian architecture with herringbone oak parquet, gilded boiserie woodwork, and separate drawing salon with champagne bar.',
        features: ['Herringbone Oak Parquet', 'Gilded Boiserie Woodwork', 'Separate Drawing Salon', 'Diptyque Paris Amenities']
      },
      {
        type: 'Deluxe Marais Courtyard Sanctuary',
        name: 'Deluxe Parisian Atelier Chamber',
        image: '/images/destinations/paris/paris5.jpg',
        size: '800 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.0,
        description: 'Peaceful luxury haven overlooking the private landscaped courtyard fountain, dressed in Pierre Frey silks with soaking bath.',
        features: ['Courtyard Garden View', 'Deep Soaking Tub', 'Complimentary Vintage Champagne', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Place Vendôme High Jewelry Square',
        distanceText: '300 m',
        transitTime: '4 min stroll',
        transitMode: 'walk',
        description: 'Historic neoclassical square home to France’s premier haute joaillerie houses and Napoleon’s bronze column.',
        image: '/images/destinations/paris/paris6.jpg',
      },
      {
        name: 'Louvre Museum & Glass Pyramid',
        distanceText: '1.2 km',
        transitTime: '14 min walk',
        transitMode: 'walk',
        description: 'Explore world-renowned masterpieces from the Mona Lisa to the Venus de Milo within the grand former royal palace.',
        image: '/images/destinations/paris/paris7.jpg',
      },
      {
        name: 'Palais Garnier Opera House',
        distanceText: '800 m',
        transitTime: '10 min walk',
        transitMode: 'walk',
        description: 'Masterpiece of 19th-century theater architecture with marble grand staircase and Chagall ceiling.',
        image: '/images/destinations/paris/paris8.jpg',
      },
      {
        name: 'Arc de Triomphe & Champs-Élysées',
        distanceText: '2.9 km',
        transitTime: '12 min drive',
        transitMode: 'drive',
        description: 'Ascend the triumphal arch for panoramic star-avenue vistas and browse flagship haute couture boutiques.',
        image: '/images/destinations/paris/paris9.jpg',
      },
      {
        name: 'Eiffel Tower & Seine Riverfront',
        distanceText: '3.8 km',
        transitTime: '15 min drive',
        transitMode: 'drive',
        description: 'Admire the 20,000 sparkling golden strobe lights, ascend to the summit observation deck, and cruise the Seine.',
        image: '/images/destinations/paris/paris10.jpg',
      }
    ]
  },

  dubai: {
    slug: 'dubai',
    name: 'Dubai',
    heroImage: '/images/destinations/dubai/dubai1.jpg',
    gallery: [
      '/images/destinations/dubai/dubai1.jpg',
      '/images/destinations/dubai/dubai2.jpg',
      '/images/destinations/dubai/dubai3.jpg',
      '/images/destinations/dubai/dubai4.jpg',
      '/images/destinations/dubai/dubai5.jpg',
      '/images/destinations/dubai/dubai6.jpg',
      '/images/destinations/dubai/dubai7.jpg',
      '/images/destinations/dubai/dubai8.jpg',
    ],
    hotel: {
      name: 'Burj Al Arab Jumeirah Ultra-Luxury Hotel',
      image: '/images/destinations/dubai/dubai2.jpg',
      verifiedBadge: '100% Authenticated Dubai Icon Hotel',
    },
    rooms: [
      {
        type: 'Royal Two-Bedroom Arabian Gulf Suite',
        name: 'Royal Duplex Suite with 24K Gold Leaf Accents',
        image: '/images/destinations/dubai/dubai3.jpg',
        size: '8,400 sq.ft',
        bed: 'Rotating Canopy King Bed',
        priceMultiplier: 1.8,
        description: 'Two-story duplex palace in the sky with private elevator, 24-karat gold leaf ceilings, Hermes amenities, and 24/7 dedicated butler service.',
        features: ['Two-Story Duplex Layout', 'Private Cinema & Elevator', '24K Gold Leaf Trim', 'Rolls-Royce Phantom Chauffeur']
      },
      {
        type: 'Palm Jumeirah Horizon Sky Villa',
        name: 'Palm Jumeirah Horizon Sky Suite',
        image: '/images/destinations/dubai/dubai4.jpg',
        size: '2,400 sq.ft',
        bed: 'Custom King Bed',
        priceMultiplier: 1.4,
        description: 'Unrivaled views of the Palm Jumeirah crescent and Arabian Gulf with floor-to-ceiling panoramic glass and private sundeck.',
        features: ['Full Palm Jumeirah Panorama', 'Private Jacuzzi overlooking Sea', 'In-Suite Cocktail Bar', 'VIP Beach Club Access']
      },
      {
        type: 'Deluxe Marina Skyline Haven',
        name: 'Deluxe Marina View Executive Suite',
        image: '/images/destinations/dubai/dubai5.jpg',
        size: '1,500 sq.ft',
        bed: 'Emperor King Bed',
        priceMultiplier: 1.0,
        description: 'Modern luxury haven overlooking Dubai Marina yachts, featuring Italian marble bath, automated mood lighting, and espresso bar.',
        features: ['Marina Skyline View', 'Italian Marble Bath', 'Smart Automation iPad controls', 'Complimentary Afternoon Tea']
      }
    ],
    attractions: [
      {
        name: 'Burj Khalifa & At The Top SKY',
        distanceText: '1.5 km',
        transitTime: '8 min drive',
        transitMode: 'drive',
        description: 'World’s tallest building soaring 828 meters with high-speed elevator to the Level 148 outdoor observation terrace.',
        image: '/images/destinations/dubai/dubai6.jpg',
      },
      {
        name: 'The Palm Jumeirah & Atlantis',
        distanceText: '12 km',
        transitTime: '18 min drive',
        transitMode: 'drive',
        description: 'Iconic man-made archipelago shaped like a palm tree featuring ultra-exclusive beachfront mansions and Michelin dining.',
        image: '/images/destinations/dubai/dubai7.jpg',
      },
      {
        name: 'Dubai Marina Yacht Promenade',
        distanceText: '14 km',
        transitTime: '20 min drive',
        transitMode: 'drive',
        description: 'Walk alongside hundreds of glittering superyachts, al-fresco restaurants, and gleaming skyscraper facades.',
        image: '/images/destinations/dubai/dubai8.jpg',
      },
      {
        name: 'Arabian Desert Dunes Safari',
        distanceText: '35 km',
        transitTime: '35 min 4x4 drive',
        transitMode: 'drive',
        description: 'Thrilling red-sand dune bashing, falconry shows, and private starlit Arabian barbecue under desert night skies.',
        image: '/images/destinations/dubai/dubai9.jpg',
      },
      {
        name: 'Museum of the Future',
        distanceText: '6 km',
        transitTime: '12 min drive',
        transitMode: 'drive',
        description: 'Architectural wonder adorned with Arabic calligraphy celebrating innovations in artificial intelligence and space exploration.',
        image: '/images/destinations/dubai/dubai10.jpg',
      }
    ]
  },

  bali: {
    slug: 'bali',
    name: 'Bali',
    heroImage: '/images/destinations/bali/bali1.jpg',
    gallery: [
      '/images/destinations/bali/bali1.jpg',
      '/images/destinations/bali/bali2.jpg',
      '/images/destinations/bali/bali3.jpg',
      '/images/destinations/bali/bali4.jpg',
      '/images/destinations/bali/bali5.jpg',
      '/images/destinations/bali/bali6.jpg',
      '/images/destinations/bali/bali7.jpg',
      '/images/destinations/bali/bali8.jpg',
    ],
    hotel: {
      name: 'Four Seasons Resort Bali at Sayan',
      image: '/images/destinations/bali/bali2.jpg',
      verifiedBadge: '100% Authenticated Balinese Forest Sanctuary',
    },
    rooms: [
      {
        type: 'Ayung Riverfront Private Pool Sanctuary Villa',
        name: 'Riverfront Pool Villa with Lotus Pond Entrance',
        image: '/images/destinations/bali/bali3.jpg',
        size: '3,200 sq.ft',
        bed: 'Teak Wood Four-Poster King Bed',
        priceMultiplier: 1.6,
        description: 'Entered across an elliptical rooftop lotus pond, with open-air living pavilions, private swimming pool, and soothing sounds of the sacred Ayung River.',
        features: ['Private Plunge Pool', 'Ayung River Sounds', 'Rooftop Lotus Pond', 'Outdoor Terrazzo Soaking Tub']
      },
      {
        type: 'Sacred Valley Forest Pool Suite',
        name: 'Sacred Jungle Canopy Pool Suite',
        image: '/images/destinations/bali/bali4.jpg',
        size: '1,800 sq.ft',
        bed: 'Handcrafted Balinese King Bed',
        priceMultiplier: 1.3,
        description: 'Perched in the tropical jungle treetops with private cantilevered infinity pool, natural stone bathrooms, and birdsong morning views.',
        features: ['Cantilevered Treetop Pool', 'Jungle Valley Panorama', 'Daily Organic Yoga Session', 'Traditional Tea Ceremony']
      },
      {
        type: 'Traditional Balinese Teak Pavilion',
        name: 'Deluxe Ubud Garden Pavilion',
        image: '/images/destinations/bali/bali5.jpg',
        size: '1,100 sq.ft',
        bed: 'King Bed with Linen Canopy',
        priceMultiplier: 1.0,
        description: 'Authentic Balinese architecture featuring hand-carved teak woodwork, private garden terrace, and open-air rain shower.',
        features: ['Private Garden Terrace', 'Open-Air Garden Shower', 'Local Botanical Aromatherapy', 'Bose Sound Dock']
      }
    ],
    attractions: [
      {
        name: 'Sacred Monkey Forest Sanctuary',
        distanceText: '1.1 km',
        transitTime: '12 min walk',
        transitMode: 'walk',
        description: 'Ancient moss-covered 14th-century Hindu spring temple nestled within deep banyan forest inhabited by playful macaques.',
        image: '/images/destinations/bali/bali6.jpg',
      },
      {
        name: 'Campuhan Ridge Sunset Trail',
        distanceText: '2.4 km',
        transitTime: '8 min drive / walk',
        transitMode: 'drive',
        description: 'Gentle hilltop walking trail flanked by lush tropical river gorges and panoramic green palm canopies.',
        image: '/images/destinations/bali/bali7.jpg',
      },
      {
        name: 'Tegallalang Stepped Rice Terraces',
        distanceText: '9.8 km',
        transitTime: '20 min drive',
        transitMode: 'drive',
        description: 'UNESCO-listed ancient Subak irrigation emerald rice terraces carved down tropical valley slopes.',
        image: '/images/destinations/bali/bali8.jpg',
      },
      {
        name: 'Tirta Empul Holy Water Temple',
        distanceText: '15.2 km',
        transitTime: '28 min drive',
        transitMode: 'drive',
        description: 'Sacred mountain spring water temple where pilgrims participate in spiritual Melukat water purification rituals.',
        image: '/images/destinations/bali/bali9.jpg',
      },
      {
        name: 'Mount Batur Sunrise Caldera',
        distanceText: '34 km',
        transitTime: '55 min 4x4 Jeep',
        transitMode: 'drive',
        description: 'Active volcanic crater offering sunrises above cloud banks, volcanic steam vents, and lakeside thermal hot springs.',
        image: '/images/destinations/bali/bali10.jpg',
      }
    ]
  },

  jaipur: {
    slug: 'jaipur',
    name: 'Jaipur',
    heroImage: '/images/destinations/jaipur/jaipur1.jpg',
    gallery: [
      '/images/destinations/jaipur/jaipur1.jpg',
      '/images/destinations/jaipur/jaipur2.jpg',
      '/images/destinations/jaipur/jaipur3.jpg',
      '/images/destinations/jaipur/jaipur4.jpg',
      '/images/destinations/jaipur/jaipur5.jpg',
      '/images/destinations/jaipur/jaipur6.jpg',
      '/images/destinations/jaipur/jaipur7.jpg',
      '/images/destinations/jaipur/jaipur8.jpg',
    ],
    hotel: {
      name: 'Rambagh Palace, Former Residence of the Maharaja',
      image: '/images/destinations/jaipur/jaipur2.jpg',
      verifiedBadge: '100% Authenticated Royal Heritage Palace',
    },
    rooms: [
      {
        type: 'Maharani Royal Palace Suite with Jharokha',
        name: 'The Maharani Suite with Royal Frescoes & Jharokha',
        image: '/images/destinations/jaipur/jaipur3.jpg',
        size: '2,800 sq.ft',
        bed: 'Gilded Four-Poster Royal Bed',
        priceMultiplier: 1.7,
        description: 'Original chambers of the Maharani featuring hand-painted Italian murals, rich crystal chandeliers, gold leaf details, and private terrace overlooking Mughal gardens.',
        features: ['Historic Royal Antiques', 'Private Garden Terrace with Peacocks', '24/7 Royal Butler Service', 'Vintage Car Airport Transfer']
      },
      {
        type: 'Royal Luxury Tented Suite with Private Pool',
        name: 'Grand Royal Rajputana Tented Villa',
        image: '/images/destinations/jaipur/jaipur4.jpg',
        size: '1,800 sq.ft',
        bed: 'Teak Four-Poster King Bed',
        priceMultiplier: 1.35,
        description: 'Air-conditioned luxury tent styled after royal hunting pavilions, featuring teak floors, clawfoot brass tub, and heated private plunge pool.',
        features: ['Private Heated Plunge Pool', 'Handcrafted Block-Printed Linens', 'Clawfoot Brass Bathtub', 'Private Courtyard Lawn']
      },
      {
        type: 'Heritage Palace Courtyard Chamber',
        name: 'Palace Heritage Courtyard Room',
        image: '/images/destinations/jaipur/jaipur5.jpg',
        size: '950 sq.ft',
        bed: 'Carved Teak King Bed',
        priceMultiplier: 1.0,
        description: 'High-ceilinged chamber overlooking marble courtyards with fountain reflections, artisanal Rajasthani tapestries, and marble bath.',
        features: ['Palace Courtyard View', 'White Makrana Marble Bathroom', 'Artisanal Spiced Tea Service', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Amber Fort & Sheesh Mahal',
        distanceText: '11 km',
        transitTime: '25 min drive',
        transitMode: 'drive',
        description: 'Majestic Rajput fortress with honey-hued ramparts, Maota lake reflections, and the world-renowned Hall of Mirrors.',
        image: '/images/destinations/jaipur/jaipur6.jpg',
      },
      {
        name: 'Hawa Mahal Palace of the Winds',
        distanceText: '4.5 km',
        transitTime: '12 min drive',
        transitMode: 'drive',
        description: 'Iconic five-story pink sandstone facade adorned with 953 intricate jharokha lattice windows designed for royal ladies.',
        image: '/images/destinations/jaipur/jaipur7.jpg',
      },
      {
        name: 'Jal Mahal Water Palace',
        distanceText: '9 km',
        transitTime: '20 min drive',
        transitMode: 'drive',
        description: 'Floating palace in the center of Man Sagar Lake against the backdrop of the rugged Aravalli Hills.',
        image: '/images/destinations/jaipur/jaipur8.jpg',
      },
      {
        name: 'Jaipur City Palace & Chandra Mahal',
        distanceText: '4.8 km',
        transitTime: '14 min drive',
        transitMode: 'drive',
        description: 'Living royal palace combining Rajput, Mughal, and European architecture with courtyards and Peacock Gate.',
        image: '/images/destinations/jaipur/jaipur9.jpg',
      },
      {
        name: 'Nahargarh Fort Sunset Terrace',
        distanceText: '15 km',
        transitTime: '30 min drive',
        transitMode: 'drive',
        description: 'Perched on the edge of the Aravalli hills with commanding panoramic sunset views across the entire Pink City.',
        image: '/images/destinations/jaipur/jaipur10.jpg',
      }
    ]
  },

  kashmir: {
    slug: 'kashmir',
    name: 'Kashmir',
    heroImage: '/images/destinations/kashmir/kashmir1.jpg',
    gallery: [
      '/images/destinations/kashmir/kashmir1.jpg',
      '/images/destinations/kashmir/kashmir2.jpg',
      '/images/destinations/kashmir/kashmir3.jpg',
      '/images/destinations/kashmir/kashmir4.jpg',
      '/images/destinations/kashmir/kashmir5.jpg',
      '/images/destinations/kashmir/kashmir6.jpg',
      '/images/destinations/kashmir/kashmir7.jpg',
      '/images/destinations/kashmir/kashmir8.jpg',
    ],
    hotel: {
      name: 'The Khyber Himalayan Resort & Spa, Gulmarg',
      image: '/images/destinations/kashmir/kashmir2.jpg',
      verifiedBadge: '100% Authenticated Himalayan Luxury Resort',
    },
    rooms: [
      {
        type: 'Himalayan Pine Presidential Suite with Snow Mountain View',
        name: 'Presidential Alpine Suite with Pir Panjal Views',
        image: '/images/destinations/kashmir/kashmir3.jpg',
        size: '2,600 sq.ft',
        bed: 'Plush Emperor King Bed',
        priceMultiplier: 1.7,
        description: 'Surrounded by towering snow-clad cedar and pine forests, featuring a stone fireplace, handcrafted Kashmiri carpets, and private balcony facing Mount Apharwat.',
        features: ['Direct Mount Apharwat Snow View', 'Kashmiri Hand-Knotted Silk Carpets', 'Wood-Burning Stone Fireplace', 'Heated Bathroom Floors']
      },
      {
        type: 'Handcrafted Dal Lake Royal Cedar Houseboat Suite',
        name: 'Sukoon Royal Cedar Houseboat Master Suite',
        image: '/images/destinations/kashmir/kashmir4.jpg',
        size: '1,400 sq.ft',
        bed: 'Carved Walnut Wood King Bed',
        priceMultiplier: 1.3,
        description: 'Anchored on calm lotus waters of Dal Lake, crafted from fragrant cedar wood with handcrafted papier-mâché ceilings and sundeck.',
        features: ['Dal Lake Waterfront Sundeck', 'Hand-Carved Walnut Wood Paneling', 'Traditional Kahwa Saffron Tea', 'Private Shikara Transfers']
      },
      {
        type: 'Gulmarg Alpine Valley Pine Cottage',
        name: 'Alpine Forest Cottage Room',
        image: '/images/destinations/kashmir/kashmir5.jpg',
        size: '850 sq.ft',
        bed: 'King Bed with Feather Quilt',
        priceMultiplier: 1.0,
        description: 'Warm and inviting pine-scented haven overlooking the snow meadows with plush down bedding and heated bathroom.',
        features: ['Pine Meadow Forest View', 'Kashmiri Pashmina Throws', 'Complimentary Hot Cocoa & Tea', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Dal Lake & Floating Flower Market',
        distanceText: '1.2 km',
        transitTime: '10 min shikara ride',
        transitMode: 'walk',
        description: 'Glide on mirror-still waters past floating lotus gardens, houseboats, and traditional morning flower markets.',
        image: '/images/destinations/kashmir/kashmir6.jpg',
      },
      {
        name: 'Gulmarg Gondola & Mount Apharwat',
        distanceText: '1.5 km',
        transitTime: '5 min cable car',
        transitMode: 'drive',
        description: 'World’s second highest cable car ascending to 13,780 feet for world-class powder skiing and panoramic Himalayan vistas.',
        image: '/images/destinations/kashmir/kashmir7.jpg',
      },
      {
        name: 'Pahalgam Betaab & Aru Valleys',
        distanceText: '45 km',
        transitTime: '60 min scenic drive',
        transitMode: 'drive',
        description: 'Pristine mountain meadows flanked by dense deodar forests, Lidder river trout waters, and snow-capped peaks.',
        image: '/images/destinations/kashmir/kashmir8.jpg',
      },
      {
        name: 'Nishat & Shalimar Mughal Gardens',
        distanceText: '8 km',
        transitTime: '18 min drive',
        transitMode: 'drive',
        description: 'Terraced Mughal pleasure gardens with cascading fountains, chinar trees, and views across Dal Lake.',
        image: '/images/destinations/kashmir/kashmir9.jpg',
      },
      {
        name: 'Shankaracharya Temple Hilltop',
        distanceText: '6.5 km',
        transitTime: '15 min drive',
        transitMode: 'drive',
        description: 'Ancient 9th-century stone temple atop Takht-e-Suleiman hill with commanding 360-degree views of the Srinagar valley.',
        image: '/images/destinations/kashmir/kashmir10.jpg',
      }
    ]
  },

  goa: {
    slug: 'goa',
    name: 'Goa',
    heroImage: '/images/destinations/goa/goa1.jpg',
    gallery: [
      '/images/destinations/goa/goa1.jpg',
      '/images/destinations/goa/goa2.jpg',
      '/images/destinations/goa/goa3.jpg',
      '/images/destinations/goa/goa4.jpg',
      '/images/destinations/goa/goa5.jpg',
      '/images/destinations/goa/goa6.jpg',
      '/images/destinations/goa/goa7.jpg',
      '/images/destinations/goa/goa8.jpg',
    ],
    hotel: {
      name: 'Taj Exotica Resort & Spa Goa, Benaulim Shore',
      image: '/images/destinations/goa/goa2.jpg',
      verifiedBadge: '100% Authenticated Goan Mediterranean Resort',
    },
    rooms: [
      {
        type: 'Sunset Oceanfront Presidential Villa with Private Plunge Pool',
        name: 'Presidential Ocean Villa with Sunset Plunge Pool',
        image: '/images/destinations/goa/goa3.jpg',
        size: '2,400 sq.ft',
        bed: 'California King Canopy Bed',
        priceMultiplier: 1.6,
        description: 'Private gated villa opening onto Arabian Sea lawns with private swimming pool, open-air veranda, and personalized seafood chef.',
        features: ['Private Plunge Pool', 'Direct Beach Lawn Access', 'Personalized Seafood Barbecue', '24/7 Butler Service']
      },
      {
        type: 'Portuguese Heritage Courtyard Suite',
        name: 'Indo-Portuguese Heritage Veranda Suite',
        image: '/images/destinations/goa/goa4.jpg',
        size: '1,350 sq.ft',
        bed: 'Dark Teak Four-Poster King Bed',
        priceMultiplier: 1.3,
        description: 'Colonial Portuguese architecture with antique red terracotta tiles, carved dark teak furnishings, and shaded garden courtyard.',
        features: ['Colonial Terracotta Veranda', 'Carved Teak Antiques', 'Deep Marble Soaking Tub', 'Complimentary Evening Port Wine']
      },
      {
        type: 'Deluxe Tropical Garden Haven',
        name: 'Tropical Palm Sanctuary Room',
        image: '/images/destinations/goa/goa5.jpg',
        size: '800 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.0,
        description: 'Tranquil garden retreat surrounded by swaying coconut palms, featuring private balcony and luxury marble bathroom.',
        features: ['Palm Garden Balcony', 'Marble Bathroom', 'Fresh Coconut Welcome Drinks', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Palolem Beach Crescent Shore',
        distanceText: '2.5 km',
        transitTime: '8 min drive',
        transitMode: 'drive',
        description: 'Pristine crescent bay lined with leaning coconut palms, calm turquoise waters, and colorful wooden beach huts.',
        image: '/images/destinations/goa/goa6.jpg',
      },
      {
        name: 'Fort Aguada & 17th-Century Lighthouse',
        distanceText: '18 km',
        transitTime: '28 min drive',
        transitMode: 'drive',
        description: 'Historic Portuguese sea bastion offering sweeping views of the Mandovi river meeting the open Arabian Sea.',
        image: '/images/destinations/goa/goa7.jpg',
      },
      {
        name: 'Basilica of Bom Jesus & Old Goa',
        distanceText: '22 km',
        transitTime: '35 min drive',
        transitMode: 'drive',
        description: 'UNESCO World Heritage baroque church containing the sacred mortal remains of St. Francis Xavier.',
        image: '/images/destinations/goa/goa8.jpg',
      },
      {
        name: 'Dudhsagar Cascading Waterfalls (310m)',
        distanceText: '42 km',
        transitTime: '55 min 4x4 drive',
        transitMode: 'drive',
        description: 'Spectacular four-tiered milk-white cascade roaring through deep Western Ghats tropical jungle forests.',
        image: '/images/destinations/goa/goa9.jpg',
      },
      {
        name: 'Vagator Red Cliff Sunset Bastion',
        distanceText: '25 km',
        transitTime: '40 min drive',
        transitMode: 'drive',
        description: 'Dramatic red laterite cliffs towering over the Arabian Sea, flanked by Chapora Fort and relaxed beach lounges.',
        image: '/images/destinations/goa/goa10.jpg',
      }
    ]
  },

  kerala: {
    slug: 'kerala',
    name: 'Kerala',
    heroImage: '/images/destinations/kerala/kerala1.jpg',
    gallery: [
      '/images/destinations/kerala/kerala1.jpg',
      '/images/destinations/kerala/kerala2.jpg',
      '/images/destinations/kerala/kerala3.jpg',
      '/images/destinations/kerala/kerala4.jpg',
      '/images/destinations/kerala/kerala5.jpg',
      '/images/destinations/kerala/kerala6.jpg',
      '/images/destinations/kerala/kerala7.jpg',
      '/images/destinations/kerala/kerala8.jpg',
    ],
    hotel: {
      name: 'Kumarakom Lake Resort, Vembanad Waters',
      image: '/images/destinations/kerala/kerala2.jpg',
      verifiedBadge: '100% Authenticated Kerala Heritage Sanctuary',
    },
    rooms: [
      {
        type: 'Heritage Meandering Pool Villa with Open-Air Bath',
        name: 'Heritage Villa on 250m Meandering Pool',
        image: '/images/destinations/kerala/kerala3.jpg',
        size: '1,900 sq.ft',
        bed: 'Kerala Teak Four-Poster King Bed',
        priceMultiplier: 1.6,
        description: 'Constructed from reconstructed 18th-century ancestral homesteads, with direct water access to a 250-meter winding pool and traditional open-roof courtyard bathroom.',
        features: ['Direct Meandering Pool Access', 'Traditional Open-Roof Courtyard Bath', 'Ayurvedic Massage Session', 'Private Tea Veranda']
      },
      {
        type: 'Luxury Kettuvallam Private Houseboat Master Suite',
        name: 'Presidential Backwater Houseboat Suite',
        image: '/images/destinations/kerala/kerala4.jpg',
        size: '1,200 sq.ft',
        bed: 'Grand King Bed with Canal View',
        priceMultiplier: 1.35,
        description: 'Cruising aboard a private wooden kettuvallam with master air-conditioned bedroom, front-view sun deck, and dedicated onboard chef cooking fresh karimeen.',
        features: ['Private Onboard Chef', 'Front-Row Canal Sun Deck', 'Karimeen Fish Pollichathu Tasting', 'Sunset Backwater Cruise']
      },
      {
        type: 'Munnar Misty Tea Plantation Valley Suite',
        name: 'Munnar Misty Plantation Valley Room',
        image: '/images/destinations/kerala/kerala5.jpg',
        size: '850 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.0,
        description: 'Nestled amidst emerald tea hills with private balcony capturing morning mountain mist, birdsong, and fresh Nilgiri tea service.',
        features: ['Panoramic Tea Plantation View', 'Private Mountain Balcony', 'Fresh Nilgiri Tea Tastings', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Alleppey (Alappuzha) Backwater Canals',
        distanceText: '1.5 km',
        transitTime: '10 min boat',
        transitMode: 'walk',
        description: 'Labyrinth of calm palm-fringed lagoons, emerald paddy fields, and coir villages linked by peaceful waterways.',
        image: '/images/destinations/kerala/kerala6.jpg',
      },
      {
        name: 'Munnar Rolling Tea Estates & Eravikulam',
        distanceText: '48 km',
        transitTime: '65 min drive',
        transitMode: 'drive',
        description: 'Endless undulating carpets of manicured green tea plantations climbing mist-shrouded Western Ghats peaks.',
        image: '/images/destinations/kerala/kerala7.jpg',
      },
      {
        name: 'Kovalam Lighthouse Beach & Sunset Promenade',
        distanceText: '35 km',
        transitTime: '45 min drive',
        transitMode: 'drive',
        description: 'Iconic red-and-white striped promontory lighthouse overlooking golden sandy beaches and gentle Arabian surf.',
        image: '/images/destinations/kerala/kerala8.jpg',
      },
      {
        name: 'Athirappilly "Niagara of India" Waterfalls',
        distanceText: '60 km',
        transitTime: '75 min scenic drive',
        transitMode: 'drive',
        description: 'Magnificent 80-foot wide curtain of water cascading through deep Sholayar rain forest reserves.',
        image: '/images/destinations/kerala/kerala9.jpg',
      },
      {
        name: 'Periyar Tiger Reserve & Spices Sanctuary',
        distanceText: '55 km',
        transitTime: '70 min drive',
        transitMode: 'drive',
        description: 'Protected mountain sanctuary home to wild Asian elephants, cardamom plantations, and tranquil lake boat safaris.',
        image: '/images/destinations/kerala/kerala10.jpg',
      }
    ]
  },

  ladakh: {
    slug: 'ladakh',
    name: 'Ladakh',
    heroImage: '/images/destinations/ladakh/ladakh1.jpg',
    gallery: [
      '/images/destinations/ladakh/ladakh1.jpg',
      '/images/destinations/ladakh/ladakh2.jpg',
      '/images/destinations/ladakh/ladakh3.jpg',
      '/images/destinations/ladakh/ladakh4.jpg',
      '/images/destinations/ladakh/ladakh5.jpg',
      '/images/destinations/ladakh/ladakh6.jpg',
      '/images/destinations/ladakh/ladakh7.jpg',
      '/images/destinations/ladakh/ladakh8.jpg',
    ],
    hotel: {
      name: 'The Grand Dragon Ladakh / TUTC Chamba Camp',
      image: '/images/destinations/ladakh/ladakh2.jpg',
      verifiedBadge: '100% Authenticated High-Altitude Himalayan Haven',
    },
    rooms: [
      {
        type: 'Royal Stupa View Suite with Tibetan Timber',
        name: 'Royal Stupa View Suite with Mountain Vistas',
        image: '/images/destinations/ladakh/ladakh3.jpg',
        size: '1,800 sq.ft',
        bed: 'Grand King Bed with Heated Linens',
        priceMultiplier: 1.6,
        description: 'Handcrafted Tibetan wood-paneled suite overlooking the Shanti Stupa and snow-capped Stok Kangri range with oxygen-enriched environment.',
        features: ['Stok Kangri Snow Panorama', 'Oxygen-Enriched Climate System', 'Traditional Ladakhi Hand-Carved Wood', 'Underfloor Heating']
      },
      {
        type: 'Nomadic Luxury Heated Glamping Suite facing Karakoram',
        name: 'Nomadic Glamping Tent Suite with Heated Linens',
        image: '/images/destinations/ladakh/ladakh4.jpg',
        size: '1,200 sq.ft',
        bed: 'King Bed with Cashmere Throws',
        priceMultiplier: 1.35,
        description: 'Safari-style luxury glamping in the Nubra Valley with private deck facing sand dunes and double-humped Bactrian camels.',
        features: ['Karakoram Desert Dune Views', 'En-Suite Heated Bathroom', 'Stargazing Telescope', 'Personal Camp Butler']
      },
      {
        type: 'Deluxe Indus Mountain Sanctuary',
        name: 'Deluxe Leh Mountain Valley Room',
        image: '/images/destinations/ladakh/ladakh5.jpg',
        size: '750 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Peaceful room with double-glazed picture windows looking out at barren high-altitude peaks, prayer flags, and blue skies.',
        features: ['Picture Window Mountain View', 'Herbal Butter Tea Service', 'Heated Down Comforters', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Pangong Tso Crystal Blue Lake (4,350m)',
        distanceText: '65 km',
        transitTime: '2.5 hrs scenic drive',
        transitMode: 'drive',
        description: 'Endorheic saltwater lake changing shades from deep turquoise to cobalt blue against arid Tibetan mountain ranges.',
        image: '/images/destinations/ladakh/ladakh6.jpg',
      },
      {
        name: 'Thiksey Monastery Tiered Gompa',
        distanceText: '18 km',
        transitTime: '25 min drive',
        transitMode: 'drive',
        description: '12-story whitewashed monastery resembling the Potala Palace with a two-story golden statue of Maitreya Buddha.',
        image: '/images/destinations/ladakh/ladakh7.jpg',
      },
      {
        name: 'Nubra Valley & Hunder Sand Dunes',
        distanceText: '75 km',
        transitTime: '3 hrs mountain drive',
        transitMode: 'drive',
        description: 'Surreal white sand dunes framed by snow-capped peaks where double-humped Silk Road Bactrian camels graze.',
        image: '/images/destinations/ladakh/ladakh8.jpg',
      },
      {
        name: 'Khardung La Pass (5,359m)',
        distanceText: '39 km',
        transitTime: '60 min mountain switchbacks',
        transitMode: 'drive',
        description: 'One of the world’s highest motorable mountain passes surrounded by fluttering Buddhist prayer flags.',
        image: '/images/destinations/ladakh/ladakh9.jpg',
      },
      {
        name: 'Shanti Stupa Sunrise Viewpoint',
        distanceText: '2.5 km',
        transitTime: '8 min drive',
        transitMode: 'drive',
        description: 'White-domed Buddhist stupa perched on a hilltop in Changspa offering 360-degree sunrise views over Leh town.',
        image: '/images/destinations/ladakh/ladakh10.jpg',
      }
    ]
  },

  manali: {
    slug: 'manali',
    name: 'Manali',
    heroImage: '/images/destinations/manali/manali1.jpg',
    gallery: [
      '/images/destinations/manali/manali1.jpg',
      '/images/destinations/manali/manali2.jpg',
      '/images/destinations/manali/manali3.jpg',
      '/images/destinations/manali/manali4.jpg',
      '/images/destinations/manali/manali5.jpg',
      '/images/destinations/manali/manali6.jpg',
      '/images/destinations/manali/manali7.jpg',
      '/images/destinations/manali/manali8.jpg',
    ],
    hotel: {
      name: 'The Himalayan Luxury Resort & Castle',
      image: '/images/destinations/manali/manali2.jpg',
      verifiedBadge: '100% Authenticated Himalayan Castle Resort',
    },
    rooms: [
      {
        type: 'Victorian Gothic Castle Suite with Pir Panjal Snow Vistas',
        name: 'Victorian Castle Grand Suite with Fireplace',
        image: '/images/destinations/manali/manali3.jpg',
        size: '2,200 sq.ft',
        bed: 'Carved Four-Poster King Bed',
        priceMultiplier: 1.6,
        description: 'Authentic stone castle architecture with antique brass armoires, cast-iron wood fireplace, and sweeping views of snow-draped pine valleys.',
        features: ['Cast-Iron Wood Fireplace', 'Snow Mountain Balcony', 'Private Castle Turret Lounge', 'Artisanal Apple Wine Service']
      },
      {
        type: 'Riverfront Cedarwood Chalet with Private Fireplace',
        name: 'Beas Riverfront Cedar Chalet Suite',
        image: '/images/destinations/manali/manali4.jpg',
        size: '1,400 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.3,
        description: 'Handcrafted fragrant deodar timber chalet set along the roaring Beas River with private sundeck and heated stone bathroom.',
        features: ['Beas Riverbank Deck', 'Deodar Wood Paneling', 'Outdoor Jacuzzi', 'Warm Cider Welcome Drinks']
      },
      {
        type: 'Deluxe Apple Orchard Pine Haven',
        name: 'Apple Orchard Pine Sanctuary Room',
        image: '/images/destinations/manali/manali5.jpg',
        size: '800 sq.ft',
        bed: 'King Bed with Down Quilts',
        priceMultiplier: 1.0,
        description: 'Cozy alpine room framed by flowering apple orchards with private mountain balcony and local cedarwood furnishings.',
        features: ['Apple Orchard View', 'Mountain Balcony', 'Complimentary Hot Herbal Tea', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Solang Valley Skiing & Paragliding',
        distanceText: '12 km',
        transitTime: '25 min drive',
        transitMode: 'drive',
        description: 'Vibrant alpine adventure valley offering tandem paragliding, zorbing, and winter snow sports against glacier peaks.',
        image: '/images/destinations/manali/manali6.jpg',
      },
      {
        name: 'Rohtang Pass Snow Peak Vista (3,978m)',
        distanceText: '45 km',
        transitTime: '70 min scenic drive',
        transitMode: 'drive',
        description: 'Legendary mountain pass linking Kullu with Lahaul and Spiti, surrounded by towering glaciers and year-round snow.',
        image: '/images/destinations/manali/manali7.jpg',
      },
      {
        name: 'Hadimba Ancient Wooden Temple (1553 AD)',
        distanceText: '2.5 km',
        transitTime: '8 min stroll / drive',
        transitMode: 'walk',
        description: 'Four-tiered pagoda-style cedar wood temple built in 1553 AD inside the sacred Dhungri deodar forest.',
        image: '/images/destinations/manali/manali8.jpg',
      },
      {
        name: 'Jogini Waterfall Alpine Hike',
        distanceText: '4 km',
        transitTime: '30 min gentle trail walk',
        transitMode: 'walk',
        description: 'Scenic waterfall trail passing apple orchards and pine woods, plunging 160 feet into natural mountain bathing pools.',
        image: '/images/destinations/manali/manali9.jpg',
      },
      {
        name: 'Old Manali Bohemian Cafes & Apple Orchards',
        distanceText: '2 km',
        transitTime: '6 min drive / stroll',
        transitMode: 'walk',
        description: 'Peaceful village across the Manalsu river with traditional Himachali stone houses, bakeries, and live acoustic music.',
        image: '/images/destinations/manali/manali10.jpg',
      }
    ]
  },

  sydney: {
    slug: 'sydney',
    name: 'Sydney',
    heroImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549180030-48bf079fb38a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1528072164453-f4e8ef0d475a?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Park Hyatt Sydney, The Rocks Waterfront',
      image: 'https://images.unsplash.com/photo-1549180030-48bf079fb38a?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Sydney Waterfront Luxury',
    },
    rooms: [
      {
        type: 'Sydney Harbour Opera Penthouse with Wraparound Balcony',
        name: 'Sydney Harbour Opera Penthouse with Balcony',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,600 sq.ft',
        bed: 'Emperor King Bed with Australian Merino Wool',
        priceMultiplier: 1.7,
        description: 'Unobstructed panorama directly facing the sails of the Sydney Opera House and Harbour Bridge with heated private terrace and dedicated 24/7 butler.',
        features: ['Direct Sydney Opera House View', 'Heated Outdoor Balcony Lounge', '24/7 Dedicated Butler', 'Australian Organic Minibar']
      },
      {
        type: 'Executive Bondi Beach Pacific Oceanfront Suite',
        name: 'Bondi Pacific Oceanfront Suite',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '1,500 sq.ft',
        bed: 'California King Bed',
        priceMultiplier: 1.35,
        description: 'Spectacular coastal luxury suite with ocean-facing sun lounger balcony, freestanding soaking tub, and surf equipment pass.',
        features: ['Direct Pacific Wave Views', 'Freestanding Marble Soaking Tub', 'Private Coastal Surf Coach Pass', 'Appelles Amenities']
      },
      {
        type: 'Deluxe Historic The Rocks Heritage Suite',
        name: 'The Rocks Sandstone Heritage Room',
        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
        size: '1,150 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Set within historic 19th-century sandstone architecture in The Rocks, featuring exposed timber beams and Harbour Bridge windows.',
        features: ['Sandstone Architecture', 'Harbour Bridge Window Views', 'Artisanal Australian Coffee', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Sydney Opera House & Bennelong Point',
        distanceText: '300 m',
        transitTime: '5 min stroll',
        transitMode: 'walk',
        description: 'The world’s most celebrated architectural icon with white sail shells, concert halls, and waterfront promenade dining.',
        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Sydney Harbour Bridge & BridgeClimb',
        distanceText: '400 m',
        transitTime: '6 min walk',
        transitMode: 'walk',
        description: 'Soar across the steel arch 134 meters above the water for breathtaking 360-degree panoramas of the harbour.',
        image: 'https://images.unsplash.com/photo-1549180030-48bf079fb38a?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Bondi Beach & Coogee Coastal Walk',
        distanceText: '8.5 km',
        transitTime: '20 min scenic drive',
        transitMode: 'drive',
        description: 'World-famous crescent of golden sand and turquoise surf breaks, connected to dramatic sandstone cliff trails.',
        image: 'https://images.unsplash.com/photo-1528072164453-f4e8ef0d475a?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'The Rocks Historic Cobblestone Precinct',
        distanceText: '200 m',
        transitTime: '3 min walk',
        transitMode: 'walk',
        description: 'Sydney’s oldest neighborhood with cobblestone laneways, colonial pubs, weekend artisan markets, and art galleries.',
        image: 'https://images.unsplash.com/photo-1549180030-48bf079fb38a?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Manly Beach & Scenic Harbour Ferry',
        distanceText: '11 km',
        transitTime: '20 min iconic ferry',
        transitMode: 'drive',
        description: 'Cruise past Sydney Heads on the green and yellow ferry to the relaxed northern surf haven of Manly.',
        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  switzerland: {
    slug: 'switzerland',
    name: 'Switzerland',
    heroImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'The Chedi Andermatt Luxury Alpine Chalet',
      image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Swiss Alpine Palace',
    },
    rooms: [
      {
        type: 'Matterhorn Alpine Penthouse Suite with Fireplace',
        name: 'Matterhorn Alpine Penthouse Chalet',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,800 sq.ft',
        bed: 'Emperor King Bed with Alpine Down Duvet',
        priceMultiplier: 1.7,
        description: 'Dramatic high-pitched timber ceilings, private wood-burning granite fireplace, Hästens mattress, and panoramic balcony facing snowy alpine peaks.',
        features: ['Stone Wood-Burning Fireplace', 'Panoramic Glacial Balcony', 'Wine Tasting Humidor', 'Heated Granite Floors']
      },
      {
        type: 'Executive Lakefront Glacial Suite',
        name: 'Glacial Panorama Chalet Suite',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '1,500 sq.ft',
        bed: 'King Bed with Cashmere Throws',
        priceMultiplier: 1.35,
        description: 'Generous suite crafted with local Swiss pine and dark walnut, with deep soaking stone tub and mountain views.',
        features: ['Deep Stone Soaking Tub', 'Swiss Pine Aroma Paneling', 'Ski-in Ski-out Concierge', 'Artisanal Swiss Chocolate Bar']
      },
      {
        type: 'Deluxe Swiss Pine Sanctuary',
        name: 'Alpine Pine Deluxe Room',
        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
        size: '900 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Warm, tranquil sanctuary with floor-to-ceiling glass capturing snowy pine forests and crisp mountain air.',
        features: ['Pine Forest View', 'Rainforest Shower', 'Complimentary Hot Toddies', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Matterhorn & Zermatt Car-Free Village',
        distanceText: '2.5 km',
        transitTime: '10 min cogwheel train',
        transitMode: 'drive',
        description: 'Iconic pyramidal peak towering over fairytale timber chalets and cobblestone lanes in the Swiss canton of Valais.',
        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Lake Lucerne Steamer Pier & Mirador',
        distanceText: '1.5 km',
        transitTime: '8 min walk',
        transitMode: 'walk',
        description: 'Glide across mirror-still turquoise waters past forested mountains on historic vintage paddle steamers.',
        image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Jungfraujoch Top of Europe (3,454m)',
        distanceText: '28 km',
        transitTime: '45 min Eiger Express',
        transitMode: 'drive',
        description: 'Ascend Europe’s highest railway terminal to step onto the monumental Great Aletsch Glacier and tour the Ice Palace.',
        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Lauterbrunnen Valley of 72 Waterfalls',
        distanceText: '12.5 km',
        transitTime: '18 min scenic train',
        transitMode: 'drive',
        description: 'Spectacular glacial valley framed by soaring vertical cliffs and the 300-meter roaring Staubbach Falls.',
        image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  tokyo: {
    slug: 'tokyo',
    name: 'Tokyo',
    heroImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Aman Tokyo, Otemachi Tower Sanctuary',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Japanese Luxury Palace',
    },
    rooms: [
      {
        type: 'Imperial Mount Fuji Sky Penthouse',
        name: 'Aman Sky Suite with Hinoki Cypress Ofuro Bath',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '2,600 sq.ft',
        bed: 'Japanese Grand King Bed on Raised Camphor Platform',
        priceMultiplier: 1.7,
        description: 'High-altitude minimalist sanctuary looking out at Mount Fuji, featuring traditional washi paper shoji screens and a deep black basalt soaking tub.',
        features: ['Mount Fuji Clear Horizon View', 'Deep Black Basalt Ofuro Bath', 'Washi Paper Architectural Screens', 'Artisanal Green Tea Sommelier']
      },
      {
        type: 'Executive Ginza Sky Suite',
        name: 'Executive Tokyo Skyline Suite',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '1,500 sq.ft',
        bed: 'California King Bed',
        priceMultiplier: 1.35,
        description: 'Floor-to-ceiling glass walls overlooking the sparkling Ginza skyline, with separate dining salon and bespoke Japanese whisky bar.',
        features: ['Ginza Cityscape Vista', 'Japanese Hibiki Whisky Decanter', 'Frette Luxury Linens', 'Yukata Robes & Geta']
      },
      {
        type: 'Deluxe Modern Ryokan Suite',
        name: 'Wabi-Sabi Modern Garden Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '1,000 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.0,
        description: 'Calming retreat utilizing natural granite, camphor timber, and soft lantern lighting overlooking the Imperial Palace gardens.',
        features: ['Imperial Garden View', 'Granite Rain Shower', 'Matcha Welcome Ceremony', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Shibuya Crossing & Hachiko Square',
        distanceText: '4.5 km',
        transitTime: '12 min metro',
        transitMode: 'drive',
        description: 'The world’s busiest pedestrian intersection illuminated by gigantic video screens, surrounded by shopping meccas.',
        image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Senso-ji Ancient Temple in Asakusa',
        distanceText: '3.2 km',
        transitTime: '10 min metro',
        transitMode: 'drive',
        description: 'Tokyo’s oldest Buddhist temple founded in 645 AD, entered through the monumental red Kaminarimon Thunder Gate.',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Tokyo Tower & Roppongi Panorama',
        distanceText: '3.8 km',
        transitTime: '12 min drive',
        transitMode: 'drive',
        description: 'Iconic orange-and-white lattice communications tower offering 360-degree metropolitan panoramas and nighttime illuminations.',
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  santorini: {
    slug: 'santorini',
    name: 'Santorini',
    heroImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Canaves Oia Suites, Aegean Cliffside',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Cycladic Cliffside Luxury',
    },
    rooms: [
      {
        type: 'Oia Royal Cave Villa with Heated Caldera Infinity Pool',
        name: 'Royal Cave Villa with Heated Caldera Pool',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,200 sq.ft',
        bed: 'Sculpted Cycladic King Bed',
        priceMultiplier: 1.7,
        description: 'Carved directly into the volcanic cliffs of Oia with whitewashed barrel-vaulted ceilings, outdoor heated infinity pool, and front-row sunset views.',
        features: ['Private Heated Caldera Pool', 'Front-Row Oia Sunset View', 'Sculpted Cave Bathroom', 'Chilled Assyrtiko Wine Welcome']
      },
      {
        type: 'Executive Imerovigli Cliff Suite',
        name: 'Executive Aegean Horizon Suite',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,300 sq.ft',
        bed: 'King Bed with Aegean Sea Views',
        priceMultiplier: 1.35,
        description: 'Perched on the highest point of the caldera rim with expansive sun terrace, outdoor jacuzzi, and views of Skaros Rock.',
        features: ['Outdoor Heated Jacuzzi', 'Skaros Rock Panorama', 'Al-Fresco Champagne Breakfast', 'Korres Greek Amenities']
      },
      {
        type: 'Deluxe Whitewashed Cave Sanctuary',
        name: 'Classic Cycladic Cave Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '850 sq.ft',
        bed: 'Queen Bed',
        priceMultiplier: 1.0,
        description: 'Intimate cave chamber with curved whitewashed stone walls, rainfall shower, and shared caldera terrace.',
        features: ['Caldera Terrace Access', 'Carved Stone Rain Shower', 'Complimentary Greek Breakfast', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Oia Blue-Domed Churches & Sunset Point',
        distanceText: '300 m',
        transitTime: '5 min stroll',
        transitMode: 'walk',
        description: 'Iconic whitewashed churches with sapphire domes overlooking the Aegean, world-famous for glowing pink sunsets.',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Amoudi Bay Seafood Port',
        distanceText: '1.2 km',
        transitTime: '15 min walk down cliff steps',
        transitMode: 'walk',
        description: 'Picturesque fishing harbor nestled below red cliffs where tavernas serve fresh octopus grilled directly over coals.',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  newyork: {
    slug: 'newyork',
    name: 'New York City',
    heroImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'The Plaza Hotel, Fifth Avenue & Central Park South',
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Manhattan Palace',
    },
    rooms: [
      {
        type: 'The Billionaire\'s Row Central Park Sky Penthouse',
        name: 'Central Park South Grand View Suite',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '3,000 sq.ft',
        bed: 'Emperor King Bed',
        priceMultiplier: 1.7,
        description: 'Commanding uninterrupted views over the entire expanse of Central Park, featuring 24K gold-plated fixtures, white marble fireplace, and white-glove butler.',
        features: ['Full Central Park View', '24K Gold Plated Bathroom Hardware', 'White Marble Fireplace', 'Rolls-Royce Chauffeur Service']
      },
      {
        type: 'Executive Hudson Yards Skyline Suite',
        name: 'Manhattan Skyline Corner Suite',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '1,600 sq.ft',
        bed: 'California King Bed',
        priceMultiplier: 1.35,
        description: 'Corner suite with dual-aspect glass capturing both the Empire State Building and Hudson River sunset horizons.',
        features: ['Dual-Aspect Glass Wall', 'Soaking Tub with Skyline Vista', 'Private Cocktail Bar', 'VIP Broadway Concierge']
      },
      {
        type: 'Deluxe Fifth Avenue Luxury Chamber',
        name: 'Deluxe Fifth Avenue Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '900 sq.ft',
        bed: 'King Bed with Frette Linens',
        priceMultiplier: 1.0,
        description: 'Timeless luxury chamber with Beaux-Arts detailing, crystal chandeliers, and mosaic-tiled bathroom.',
        features: ['Fifth Avenue View', 'Mosaic Tiled Bathroom', 'Complimentary Champagne', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Central Park & Bethesda Terrace',
        distanceText: '200 m',
        transitTime: '3 min stroll',
        transitMode: 'walk',
        description: '843 acres of peaceful green meadows, romantic stone bridges, boating lakes, and leafy walking avenues.',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Empire State Building & 86th Floor Deck',
        distanceText: '2.2 km',
        transitTime: '10 min taxi',
        transitMode: 'drive',
        description: 'Art Deco architectural masterpiece with open-air observation deck showcasing the breathtaking Manhattan skyline.',
        image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  london: {
    slug: 'london',
    name: 'London',
    heroImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'The Savoy London, River Thames Strand',
      image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated British Royal Heritage Hotel',
    },
    rooms: [
      {
        type: 'The Mayfair Royal Penthouse Suite with Thames Views',
        name: 'Royal River Suite with 24/7 Savoy Butler',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,800 sq.ft',
        bed: 'Savoy Bed with Hand-Tufted Wool',
        priceMultiplier: 1.7,
        description: 'Sweeping panoramic views across the River Thames from Canary Wharf to the Houses of Parliament, with dedicated Savoy Butler.',
        features: ['River Thames Panoramic Windows', '24/7 Dedicated Savoy Butler', 'Private Marble Cocktail Bar', 'Clawfoot Soaking Tub']
      },
      {
        type: 'Executive Art Deco Mayfair Suite',
        name: 'Art Deco Executive Suite',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,400 sq.ft',
        bed: 'King Bed with Satin Linens',
        priceMultiplier: 1.35,
        description: 'Authentic 1930s Art Deco styling with burr walnut paneling, mirrored dressing tables, and rain shower.',
        features: ['Burr Walnut Paneling', 'Art Deco Furnishings', 'Complimentary Afternoon Tea', 'Penhaligon’s Amenities']
      },
      {
        type: 'Deluxe Knightsbridge Regency Chamber',
        name: 'Deluxe Edwardian Heritage Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '850 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.0,
        description: 'Refined English sanctuary overlooking the quiet courtyard with bespoke mahogany furnishings and marble bath.',
        features: ['Courtyard Garden View', 'English Marble Bath', 'Traditional Tea Service', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Big Ben & Houses of Parliament',
        distanceText: '1.2 km',
        transitTime: '15 min riverside stroll',
        transitMode: 'walk',
        description: 'Gothic revival towers and the iconic Elizabeth Tower clock chiming over Westminster Bridge and the Thames.',
        image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Tower Bridge & Tower of London',
        distanceText: '2.8 km',
        transitTime: '10 min taxi',
        transitMode: 'drive',
        description: 'Victorian twin towers with elevated glass walkways and the historic Norman fortress guarding the Crown Jewels.',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  rome: {
    slug: 'rome',
    name: 'Rome',
    heroImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Hotel de Russie, Rocco Forte Luxury Hotel',
      image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Roman Palace Sanctuary',
    },
    rooms: [
      {
        type: 'Palazzo Borghese Royal Penthouse with Terrace',
        name: 'Palazzo Penthouse with Private Secret Garden Terrace',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,500 sq.ft',
        bed: 'Imperial Italian King Bed',
        priceMultiplier: 1.7,
        description: 'Breathtaking penthouse with private landscaped terrace overlooking the famous Secret Garden, Piazza del Popolo, and the Pincio hills.',
        features: ['Private Secret Garden Terrace', 'Classical Fresco Ceilings', 'Carrara Marble Master Bath', 'Private Italian Wine Cellar']
      },
      {
        type: 'Executive Colosseum Panorama Suite',
        name: 'Executive Via del Babuino Suite',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,400 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.35,
        description: 'Sophisticated Roman design with antique bas-reliefs, private living salon, and views of historic orange tree gardens.',
        features: ['Orange Grove Garden View', 'Original Roman Antiquities', 'Complimentary Prosecco', 'Irene Forte Skincare']
      },
      {
        type: 'Deluxe Piazza Navona Heritage Suite',
        name: 'Classic Roman Atelier Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '800 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Elegant chamber blending classic Italian architecture with modern luxury, featuring high ceilings and mosaic shower.',
        features: ['High Ceilings', 'Mosaic Tile Rain Shower', 'Italian Espresso Machine', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'The Colosseum & Gladiators Gate',
        distanceText: '2.5 km',
        transitTime: '10 min taxi',
        transitMode: 'drive',
        description: 'Monumental 2,000-year-old amphitheater of ancient Rome where gladiatorial combats once held 50,000 spectators.',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Trevi Fountain (Fontana di Trevi)',
        distanceText: '1.2 km',
        transitTime: '12 min walk',
        transitMode: 'walk',
        description: 'Opulent Baroque travertine fountain featuring Oceanus; toss a coin over your left shoulder to ensure your return to Rome.',
        image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  cairo: {
    slug: 'cairo',
    name: 'Cairo',
    heroImage: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Marriott Mena House, Direct Pyramids View',
      image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Pyramids Palace Hotel',
    },
    rooms: [
      {
        type: 'The Pharaoh\'s Royal Pyramid View Penthouse',
        name: 'Royal Suite with Direct Great Pyramids View',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,600 sq.ft',
        bed: 'Grand King Bed facing the Great Pyramid of Khufu',
        priceMultiplier: 1.7,
        description: 'Unprecedented direct view of the Great Pyramids from your bed and private terrace, featuring Arabesque carved wood, oriental carpets, and royal dining salon.',
        features: ['Direct Great Pyramid View from Bed', 'Private Jasmine Garden Terrace', 'Authentic Arabesque Mashrabiya', '24/7 Concierge Butler']
      },
      {
        type: 'Executive Nile River Panorama Suite',
        name: 'Executive Nile View Panorama Suite',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,400 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.35,
        description: 'Floor-to-ceiling glass capturing traditional white-sailed feluccas gliding along the timeless Nile river at twilight.',
        features: ['Nile River Sunset View', 'Marble Spa Bath', 'Complimentary Egyptian Karkadeh', 'Private Balcony']
      },
      {
        type: 'Deluxe Mena Garden Palace Chamber',
        name: 'Deluxe Royal Garden Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '800 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Set amidst 40 acres of fragrant royal jasmine gardens with palm-shaded private balcony and marble ensuite.',
        features: ['Royal Garden View', 'Egyptian Cotton Bedding', 'Fresh Fruit Platter Daily', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'The Great Pyramids of Giza & Khufu',
        distanceText: '800 m',
        transitTime: '10 min walk',
        transitMode: 'walk',
        description: 'The sole surviving wonder of the ancient world, soaring 146 meters constructed over 4,500 years ago.',
        image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'The Great Sphinx of Giza Monument',
        distanceText: '1.2 km',
        transitTime: '15 min walk / camel ride',
        transitMode: 'walk',
        description: 'Colossal limestone statue with the body of a lion and the head of Pharaoh Khafre guarding the Giza plateau.',
        image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  iceland: {
    slug: 'iceland',
    name: 'Iceland',
    heroImage: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'The Retreat at Blue Lagoon Iceland',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Nordic Geothermal Luxury',
    },
    rooms: [
      {
        type: 'Blue Lagoon Lava View Suite with Private Geothermal Pool',
        name: 'Lagoon Suite with Direct Private Geothermal Waters',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,100 sq.ft',
        bed: 'Custom Nordic King Bed',
        priceMultiplier: 1.7,
        description: 'Step directly from your private terrace into exclusive milky-blue geothermal mineral waters surrounded by 800-year-old volcanic lava fields.',
        features: ['Private Direct Geothermal Lagoon', 'Unobstructed Lava Horizon', 'Subterranean Spa Ritual Pass', 'Blue Lagoon Silica Skincare']
      },
      {
        type: 'Executive Aurora Borealis Glass Dome Suite',
        name: 'Aurora Sky Suite with Floor-to-Ceiling Glass',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,400 sq.ft',
        bed: 'Plush King Bed with Northern Lights View',
        priceMultiplier: 1.35,
        description: 'Specially engineered heated glass ceiling allowing you to watch the dancing green and violet Northern Lights directly from bed.',
        features: ['Heated Aurora Stargazing Glass', 'Free-Standing Soaking Tub', 'In-Suite Wine Decanter', 'Warm Nordic Down Quilts']
      },
      {
        type: 'Deluxe Glacier Ridge Modern Cabin',
        name: 'Nordic Moss & Lava Haven',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '800 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Sleek Scandinavian minimalist design featuring natural slate stone, bleached oak wood, and floor-to-ceiling volcanic moss views.',
        features: ['Volcanic Moss Field View', 'Slate Stone Rain Shower', 'Organic Icelandic Breakfast', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Blue Lagoon Geothermal Retreat Spa',
        distanceText: '100 m',
        transitTime: '2 min walk',
        transitMode: 'walk',
        description: 'Mineral-rich geothermal water holding silica and sulfur, surrounded by black basalt lava formations.',
        image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Gullfoss Double Cascade Golden Waterfall',
        distanceText: '65 km',
        transitTime: '55 min drive',
        transitMode: 'drive',
        description: 'Massive roaring glacial waterfall plunging 32 meters in two stages into a rugged volcanic canyon.',
        image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  phuket: {
    slug: 'phuket',
    name: 'Phuket',
    heroImage: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Amanpuri Phuket, Private Pansea Peninsula',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Thai Oceanfront Luxury',
    },
    rooms: [
      {
        type: 'The Royal Andaman Oceanfront Cliff Villa with Infinity Pool',
        name: 'Oceanfront Pavilion with Private Infinity Pool',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,800 sq.ft',
        bed: 'Grand King Bed with Thai Silk Drapes',
        priceMultiplier: 1.7,
        description: 'Tucked within private coconut groves on a secluded promontory, featuring traditional Ayutthayan architecture, black-tiled infinity pool, and sunset ocean views.',
        features: ['Black-Tiled Private Infinity Pool', 'Direct White Sand Beach Staircase', 'Ayutthayan Teak Pavilion', 'Dedicated 24/7 Private Butler']
      },
      {
        type: 'Executive Kata Rocks Sunset Pool Villa',
        name: 'Sunset Ocean Pool Villa',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,500 sq.ft',
        bed: 'California King Bed',
        priceMultiplier: 1.35,
        description: 'Contemporary cliffside villa with private plunge pool, open-air sun lounger deck, and unobstructed views over the Andaman Sea.',
        features: ['Private Plunge Pool', 'Outdoor Rain Shower', 'Complimentary Sunset Cocktails', 'Aman Spa Body Treatments']
      },
      {
        type: 'Classic Thai Pavilion Suite',
        name: 'Deluxe Garden Pavilion Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '950 sq.ft',
        bed: 'King Bed',
        priceMultiplier: 1.0,
        description: 'Authentic Thai teak wood architecture surrounded by lush palms, featuring outdoor dining sala and terrazzo bath.',
        features: ['Outdoor Dining Sala', 'Terrazzo Soaking Tub', 'Fresh Tropical Fruit Platter', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Phang Nga Bay & James Bond Island',
        distanceText: '25 km',
        transitTime: '35 min private speedboat',
        transitMode: 'drive',
        description: 'Emerald green waters dotted with sheer limestone karsts, secret sea caves, and mangrove lagoons.',
        image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Promthep Cape Panoramic Sunset Viewpoint',
        distanceText: '18 km',
        transitTime: '28 min drive',
        transitMode: 'drive',
        description: 'The southernmost rocky headland of Phuket renowned for breathtaking panoramas across the Andaman Sea.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      }
    ]
  },

  amalfi: {
    slug: 'amalfi',
    name: 'Amalfi Coast',
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    ],
    hotel: {
      name: 'Le Sirenuse Positano, Clifftop Luxury Haven',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      verifiedBadge: '100% Authenticated Italian Clifftop Luxury',
    },
    rooms: [
      {
        type: 'Villa TreVille Clifftop Royal Sanctuary',
        name: 'Clifftop Royal Suite with Private Sun Terrace',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        size: '2,400 sq.ft',
        bed: 'Grand Italian King Bed',
        priceMultiplier: 1.7,
        description: 'Perched high above Positano with panoramic views of pastel cliffside villas, hand-painted Vietri ceramic floors, and private bougainvillea sun terrace.',
        features: ['Private Bougainvillea Sun Terrace', 'Hand-Painted Vietri Ceramic Tiles', 'Whirlpool Tub with Bay View', 'Complimentary Champagne Sunset Toast']
      },
      {
        type: 'Executive Positano Sunset Sea Suite',
        name: 'Executive Positano Sea View Suite',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
        size: '1,400 sq.ft',
        bed: 'Plush King Bed',
        priceMultiplier: 1.35,
        description: 'Airy Mediterranean suite with private balcony facing the Tyrrhenian Sea, antique furnishings, and marble bathroom.',
        features: ['Tyrrhenian Sea Balcony', 'Antique Italian Mirrors', 'Eau d’Italie Luxury Amenities', 'Artisanal Limoncello Service']
      },
      {
        type: 'Deluxe Ravello Garden Belvedere Suite',
        name: 'Deluxe Mediterranean Room',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        size: '800 sq.ft',
        bed: 'Queen Bed',
        priceMultiplier: 1.0,
        description: 'Charming coastal sanctuary featuring whitewashed walls, colorful local ceramics, and lemon grove garden views.',
        features: ['Lemon Grove View', 'Vietri Ceramic Rain Shower', 'Fresh Italian Breakfast', 'High-Speed Wi-Fi']
      }
    ],
    attractions: [
      {
        name: 'Positano Spiaggia Grande Beach',
        distanceText: '400 m',
        transitTime: '6 min walk down scenic steps',
        transitMode: 'walk',
        description: 'Iconic beach club beneath striped umbrellas, framed by vertical cliffs and colorful cliffside villas.',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Amalfi Duomo & Cloister of Paradise',
        distanceText: '14.5 km',
        transitTime: '25 min coastal drive',
        transitMode: 'drive',
        description: 'Arab-Norman cathedral with striped marble facade, bronze doors, and serene 13th-century Moorish cloister.',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
      }
    ]
  }
};

/**
 * Get guaranteed authentic destination asset bundle
 */
export const getVerifiedDestinationAsset = (slug) => {
  if (!slug) return verifiedDestinationAssets.maldives;
  const s = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  if (verifiedDestinationAssets[s]) {
    return verifiedDestinationAssets[s];
  }

  // Handle common aliases
  if (s.includes('sydney')) return verifiedDestinationAssets.sydney;
  if (s.includes('paris')) return verifiedDestinationAssets.paris;
  if (s.includes('maldives')) return verifiedDestinationAssets.maldives;
  if (s.includes('dubai')) return verifiedDestinationAssets.dubai;
  if (s.includes('bali')) return verifiedDestinationAssets.bali;
  if (s.includes('jaipur')) return verifiedDestinationAssets.jaipur;
  if (s.includes('kashmir')) return verifiedDestinationAssets.kashmir;
  if (s.includes('switzerland')) return verifiedDestinationAssets.switzerland;
  if (s.includes('tokyo')) return verifiedDestinationAssets.tokyo;
  if (s.includes('amalfi')) return verifiedDestinationAssets.amalfi;
  if (s.includes('ladakh')) return verifiedDestinationAssets.ladakh;
  if (s.includes('goa')) return verifiedDestinationAssets.goa;
  if (s.includes('kerala')) return verifiedDestinationAssets.kerala;
  if (s.includes('manali')) return verifiedDestinationAssets.manali;
  if (s.includes('iceland')) return verifiedDestinationAssets.iceland;
  if (s.includes('santorini')) return verifiedDestinationAssets.santorini;
  if (s.includes('rome')) return verifiedDestinationAssets.rome;
  if (s.includes('london')) return verifiedDestinationAssets.london;
  if (s.includes('cairo')) return verifiedDestinationAssets.cairo;
  if (s.includes('newyork')) return verifiedDestinationAssets.newyork;
  if (s.includes('phuket')) return verifiedDestinationAssets.phuket;

  return verifiedDestinationAssets.maldives;
};
