// Authentic package themes & luxury hotels mapped specifically per destination
const destinationPackageBlueprints = {
  maldives: {
    hotels: [
      'Soneva Fushi Overwater Reserve', 'The Ritz-Carlton Maldives Fari Islands', 'Cheval Blanc Randheli',
      'One&Only Reethi Rah Private Island', 'Waldorf Astoria Maldives Ithaafushi', 'St. Regis Maldives Vommuli Resort',
      'Anantara Kihavah Maldives Villas', 'Joali Being Bodufushi Wellness Sanctuary', 'Four Seasons Resort Landaa Giraavaru',
      'COMO Cocoa Island South Malé', 'Gili Lankanfushi Water Sanctuary', 'Patina Maldives Fari Islands',
      'Velaa Private Island Noonu Atoll', 'Baros Maldives Coral Island', 'Milaidhoo Island Baa Atoll',
      'Hurawalhi Island 5.8 Undersea Resort', 'W Maldives Fesdu Island', 'Six Senses Laamu Lagoon',
      'Niyama Private Islands Dhaalu', 'Conrad Maldives Rangali Island'
    ],
    themes: [
      { name: 'Overwater Sunset Sanctuary Retreat', desc: 'Indulge in a private sunset overwater villa with direct lagoon slide, freshwater pool, and daily gourmet champagne breakfast.' },
      { name: 'UNESCO Biosphere Manta Ray Safari', desc: 'Exclusive expedition to Hanifaru Bay in Baa Atoll to swim alongside hundreds of majestic manta rays and whale sharks.' },
      { name: 'Undersea Culinary & Coral Sanctuary', desc: 'Experience 5-course fine dining underwater surrounded by vibrant coral reefs, combined with overwater spa rituals.' },
      { name: 'Private Sandbank Romantic Haven', desc: 'A secluded sandbank in the middle of the Indian Ocean reserved exclusively for you with private chef and candlelight dinner.' },
      { name: 'Catamaran Reef & Dolphin Voyage', desc: 'Sail the azure waters on a private luxury catamaran with guided deep-reef drift diving and sunset spinner dolphin tracking.' },
      { name: 'Holistic Ayurvedic Wellness Sanctuary', desc: 'Rejuvenate body and mind with bespoke daily Ayurvedic therapies, sound healing pavilions, and oceanfront yoga.' },
      { name: 'Royal Water Reserve & Seaplane Escape', desc: 'Arrive via scenic private seaplane to a multi-bedroom palatial water reserve with dedicated butler and private yacht.' },
      { name: 'Bioluminescent Beach & Starlight Cruise', desc: 'Witness the magical glowing blue waters of Vaadhoo Island and sleep under a blanket of stars on an open-ocean deck.' },
      { name: 'Coral Propagation & Marine Biologist Eco-Luxe', desc: 'Partner with resident marine scientists to plant your own coral frame and explore untouched outer atolls.' },
      { name: 'Deep Sea Big Game Fishing & Grill', desc: 'Charter an offshore sportfishing yacht into the open Indian Ocean followed by your fresh catch prepared by your private chef.' },
      { name: 'Private Lagoon Island Castaway Experience', desc: 'Spend uninterrupted days on an uninhabited tropical islet with luxury tented pavilions, beach swings, and private butler.' },
      { name: 'Luxury Scuba Diving Atoll Odyssey', desc: 'PADI master-led diving through dramatic ocean channels, submerged thilas, and historic shipwreck reefs.' },
      { name: 'Couples Rejuvenation & Floating Breakfast', desc: 'Wake up to an ornate floating tropical fruit breakfast in your private plunge pool and couple’s massage overlooking waves.' },
      { name: 'Lagoon Watersports & Sea-Bob Adventure', desc: 'Glide underwater with high-tech sea-bobs, try foil boarding, and cruise the reef with professional instructors.' },
      { name: 'Executive Overwater Stargazing Villa', desc: 'Features a retractable master bedroom roof to sleep directly under equatorial constellations and a private observatory.' },
      { name: 'Organic Gourmet & Wine Cellar Journey', desc: 'Tasting menu crafted from organic island gardens paired with vintage champagnes from an underground sommelier cellar.' },
      { name: 'Honeymoon Lagoon Serenity Escape', desc: 'Designed exclusively for couples, with sunset vintage champagne, floral bath setups, and private yacht transfer.' },
      { name: 'Family Private Beach Residence Paradise', desc: 'Sprawling multi-level beachfront compound with private children’s lagoon play area, pool, and dedicated nanny service.' },
      { name: 'Seaplane Photography & Atoll Flyover', desc: 'Capture breathtaking aerial panoramas of turquoise rings and sandbars with private flight charters and photo masters.' },
      { name: 'Ultra-Luxe Island Buyout Experience', desc: 'The pinnacle of Maldivian exclusivity with unrestricted access to an entire private coral island and superyacht fleet.' }
    ],
    basePrice: 42000,
    priceStep: 4500
  },
  switzerland: {
    hotels: [
      'Badrutt\'s Palace Hotel St. Moritz', 'The Chedi Andermatt Alpine Resort', 'Bürgenstock Hotel & Alpine Spa Lake Lucerne',
      'The Dolder Grand Zurich', 'Victoria-Jungfrau Grand Hotel Interlaken', 'Mont Cervin Palace Zermatt',
      'Gstaad Palace Bernese Oberland', 'Kulm Hotel St. Moritz', 'Grand Hotel Kronenhof Pontresina',
      'Riffelalp Resort 2222m Zermatt', 'Park Hotel Vitznau Lake Lucerne', 'Beau-Rivage Palace Lausanne',
      'Grand Hotel des Bains Kempinski', 'The Omnia Zermatt Mountain Lodge', 'Hotel d\'Angleterre Geneva',
      'Le Grand Bellevue Gstaad', 'Romantik Hotel Schweizerhof Grindelwald', '7132 Hotel Vals Mineral Springs',
      'Tschuggen Grand Hotel Arosa', 'Grand Hotel Zermatterhof'
    ],
    themes: [
      { name: 'Matterhorn Glacier & First-Class Alpine Escape', desc: 'Wake up to majestic views of the Matterhorn in Zermatt, with ski passes and cogwheel railway tickets included.' },
      { name: 'Glacier Express Panoramic First-Class Odyssey', desc: 'Journey across 291 bridges and through 91 tunnels in luxury panoramic coaches from St. Moritz to Zermatt.' },
      { name: 'Top of Europe Jungfraujoch & Ice Palace', desc: 'Ascend to 3,454 meters altitude on the Eiger Express tricable gondola to stand atop the Great Aletsch Glacier.' },
      { name: 'Lake Lucerne Palace & Bürgenstock Alpine Spa', desc: 'Unwind in the iconic infinity pool suspended 500 meters over Lake Lucerne, with private catamaran transfers.' },
      { name: 'St. Moritz Champagne Winter & Cresta Run', desc: 'Experience the glamour of St. Moritz with horse racing on frozen lakes, luxury fur boutiques, and bobsled thrills.' },
      { name: 'Gstaad Royal Chalet & Michelin Fondue Dining', desc: 'Exclusive mountain sanctuary in Gstaad offering artisanal cheese cellar visits and horse-drawn sleigh rides.' },
      { name: 'Geneva Lakefront Grandeur & Watchmaking Masterclass', desc: 'Stay along the shores of Lake Geneva with private tours of prestigious Swiss horological ateliers and private boat tours.' },
      { name: 'Lauterbrunnen Valley of 72 Waterfalls & Hiking', desc: 'Trek beneath dramatic cascading waterfalls and towering limestone cliffs with private mountain guides.' },
      { name: 'Interlaken Twin Lakes & Paragliding Wonder', desc: 'Tandem paraglide above Lake Thun and Lake Brienz with panoramic views of the Eiger, Mönch, and Jungfrau peaks.' },
      { name: 'Vals Thermal Mineral Springs & Wellness Retreat', desc: 'Immerse in Peter Zumthor’s world-renowned quartzite thermal stone baths with bespoke mountain herb treatments.' },
      { name: 'Grindelwald First Cliff Walk & Alpine Coaster', desc: 'Walk along the steel bridge suspended over 2,000-meter drops and ride the First Glider over alpine valleys.' },
      { name: 'Rhine Falls & Zurich Guildhall Heritage', desc: 'Feel the power of Europe’s largest waterfall by private boat, followed by fine dining in Zurich’s historic guildhalls.' },
      { name: 'Montreux Chillon Castle & Lavaux Vineyards', desc: 'Stroll UNESCO terraced vineyards on the shores of Lake Geneva with private Swiss wine tastings and jazz heritage.' },
      { name: 'Helicopter Alpine Summit & Snow Landing', desc: 'Land on untouched high-altitude snowfields in a private helicopter and enjoy champagne surrounded by 4,000m peaks.' },
      { name: 'Appenzell Alpine Tradition & Cheese Heritage', desc: 'Discover ancient Swiss folk traditions, wooden architecture, and centuries-old artisan cheese dairies.' },
      { name: 'Gornergrat Sunrise & Reflection Lake Trek', desc: 'Ride the 125-year-old open-air electric cogwheel train to Gornergrat and capture the Matterhorn mirror reflection at Riffelsee.' },
      { name: 'Bernese Oberland Autumn Foliage & Castle Tour', desc: 'Explore historic fairytale castles surrounding Lake Thun bathed in golden autumn colors with private drivers.' },
      { name: 'Arosa Pine Forests & Bear Sanctuary Haven', desc: 'Recharge in peaceful high-alpine pine forests with encounters at the Arosa Bear Sanctuary and thermal spa.' },
      { name: 'Andermatt Cross-Country & Snowshoe Expedition', desc: 'Explore pristine powder snowfields in the Urseren Valley with top-tier Nordic equipment and alpine huts.' },
      { name: 'Swiss Grand Hotel Culinary & Wine Grand Tour', desc: 'An extraordinary gourmet itinerary celebrating multi-Michelin-starred Swiss master chefs and historic cellars.' }
    ],
    basePrice: 52000,
    priceStep: 4000
  },
  paris: {
    hotels: [
      'Hôtel de Crillon, Rosewood Hotel Place de la Concorde', 'The Ritz Paris Place Vendôme', 'Four Seasons Hotel George V',
      'Le Bristol Paris Rue du Faubourg', 'Shangri-La Paris (Direct Eiffel View)', 'Plaza Athénée Avenue Montaigne',
      'Le Meurice Rue de Rivoli', 'Cheval Blanc Paris Seine', 'Mandarin Oriental Paris',
      'The Peninsula Paris Avenue Kléber', 'Saint James Paris Relais & Châteaux', 'Hôtel Lutetia Saint-Germain',
      'Hôtel Plaza Tour Eiffel', 'Maison Souquet Montmartre', 'Hôtel de Vendôme',
      'La Réserve Paris Hotel & Spa', 'Park Hyatt Paris-Vendôme', 'Hôtel Madame Rêve',
      'Bulgari Hotel Paris Avenue George V', 'InterContinental Paris Le Grand'
    ],
    themes: [
      { name: 'Eiffel View Haussmannian Haute Couture Stay', desc: 'Stay in an ornate Haussmannian suite directly facing the sparkling Eiffel Tower with private champagne terrace.' },
      { name: 'Louvre After-Hours & Private Curator Tour', desc: 'Experience the Mona Lisa and Venus de Milo in peaceful tranquility with an exclusive private museum curator.' },
      { name: 'Seine River Private Luxury Yacht Dinner', desc: 'Glide down the historic River Seine under illuminated bridges with multi-course Michelin gastronomy and vintage champagne.' },
      { name: 'Palace of Versailles Hall of Mirrors & Gardens', desc: 'Step behind the velvet ropes of the King’s State Apartments and stroll the Orangerie fountains with private historian.' },
      { name: 'Place Vendôme High Jewelry & Private Atelier', desc: 'Exclusive invitations into prestigious Place Vendôme jewelry maisons and diamond crafting workshops.' },
      { name: 'Montmartre Artists & Sacré-Cœur Bohemian Walk', desc: 'Explore the cobblestone hills where Picasso and Monet painted, with private art historians and portrait sketches.' },
      { name: 'Le Marais Aristocratic Mansions & Boutique Tour', desc: 'Wander through 17th-century private courtyards, avant-garde designer concept stores, and artisanal chocolate shops.' },
      { name: 'French Gastronomy & Alain Ducasse Cooking School', desc: 'Master classic French sauces, soufflés, and baguettes at an acclaimed culinary atelier with master chefs.' },
      { name: 'Opéra Garnier Secret Passages & Royal Box', desc: 'Discover the gilded grandeur of the Palais Garnier opera house, from Chagall’s ceiling to subterranean water vaults.' },
      { name: 'Saint-Germain-des-Prés Literary Cafes & Jazz', desc: 'Trace the steps of Hemingway and Sartre at Café de Flore followed by private jazz club evenings in Saint-Germain.' },
      { name: 'Champagne Region Day Trip & Dom Pérignon Cellars', desc: 'Private chauffeur excursion to Épernay and Reims to tour historic chalk cellars and taste rare vintage champagnes.' },
      { name: 'Parisian Perfume Creation Masterclass', desc: 'Craft your own bespoke signature fragrance in a prestigious Grasse-trained Parisian perfumery atelier.' },
      { name: 'Haute Horlogerie & Vintage Flea Market Treasure Hunt', desc: 'Guided VIP access through the Marché aux Puces de Saint-Ouen for antique furniture, vintage Chanel, and rare watches.' },
      { name: 'Romantic Parisian Rooftop & Sunset Spritz', desc: 'Sip crafted cocktails on private panoramic rooftops capturing 360-degree views of the City of Light.' },
      { name: 'Giverny & Monet\'s Water Lilies Private Excursion', desc: 'Visit Claude Monet’s idyllic gardens, Japanese footbridge, and water lily ponds in the Normandy countryside.' },
      { name: 'Bespoke Vintage Citroën 2CV City Tour', desc: 'Cruise cobblestone lanes and grand boulevards in an iconic convertible vintage 2CV car with private local driver.' },
      { name: 'Château de Fontainebleau & Royal Forest Carriage', desc: 'Explore eight centuries of French royal sovereigns at Fontainebleau followed by horse-drawn carriage in the forest.' },
      { name: 'Jardin des Tuileries & Impressionist Masters', desc: 'Admire Monet’s monumental Water Lilies at Musée de l’Orangerie and enjoy café au lait by the Tuileries fountain.' },
      { name: 'Parisian Cabaret Royal VIP Box & Moulin Rouge', desc: 'Enjoy front-row VIP table service, champagne, and caviar at legendary Parisian cabaret revues.' },
      { name: 'Ultimate Paris Fashion Week Runway Experience', desc: 'Exclusive passes to premier designer fashion shows, backstage access, and bespoke styling sessions.' }
    ],
    basePrice: 48000,
    priceStep: 4200
  },
  dubai: {
    hotels: [
      'Burj Al Arab Jumeirah 7-Star Hotel', 'Atlantis The Royal Palm Jumeirah', 'Armani Hotel Dubai Burj Khalifa',
      'One&Only The Palm Luxury Resort', 'Jumeirah Al Naseem Madinat', 'Bulgari Resort Dubai Jumeira Bay',
      'The Lana, Dorchester Collection Business Bay', 'Four Seasons Resort Dubai at Jumeirah Beach', 'Bab Al Shams Desert Resort & Spa',
      'Al Maha, A Luxury Collection Desert Resort', 'Raffles The Palm Dubai', 'Mandarin Oriental Jumeira',
      'Address Sky View Downtown', 'Jumeirah Dar Al Masyar Waterways', 'Palazzo Versace Dubai Culture Village',
      'W Dubai - The Palm', 'The St. Regis Downtown Dubai', 'Address Downtown Dubai',
      'Kempinski Hotel Mall of the Emirates', 'Anantara The Palm Dubai Resort'
    ],
    themes: [
      { name: 'Burj Khalifa Sky Lounge & Armani Luxe', desc: 'Stay inside the world’s tallest tower at Armani Hotel with exclusive access to Level 148 At the Top SKY lounge.' },
      { name: 'Palm Jumeirah Superyacht & Atlantis Royal', desc: 'Charter a 90-foot private superyacht cruising around the Palm Jumeirah followed by dining at Atlantis The Royal.' },
      { name: 'Al Maha Royal Desert Dune Conservation Villa', desc: 'Secluded Bedouin-style pool villa in the Dubai Desert Conservation Reserve with daily camel treks and falconry.' },
      { name: 'Burj Al Arab 7-Star Butler Experience', desc: 'Experience two-story duplex suites with 24-karat gold iPads, personal butler, and helicopter rooftop transfers.' },
      { name: 'Skydiving Over Palm Jumeirah & Desert Dune Buggy', desc: 'High-adrenaline tandem parachute drop above the Palm archipelago and 1000cc turbo desert dune buggy rides.' },
      { name: 'Museum of the Future & Architectural Tour', desc: 'VIP skip-the-line guided exploration of Dubai’s architectural marvels and immersive futuristic exhibitions.' },
      { name: 'Madinat Jumeirah Abra Waterways & Souk Gold', desc: 'Private wooden abra boat journeys through tranquil lagoons, luxury souks, and authentic Emirati dining.' },
      { name: 'Helicopter City Skyline & World Islands Flyover', desc: 'Aerial flight over Burj Al Arab, Burj Khalifa, Dubai Frame, and the artificial World Islands archipelago.' },
      { name: 'Dubai Marina Luxury Penthouse & Beach Club', desc: 'High-floor marina duplex with panoramic Arabian Gulf sunset views and VIP cabana at Nikki Beach.' },
      { name: 'Bab Al Shams Sunset Desert Camel & Falconry', desc: 'Luxury Arabian nights experience with live Arabic musicians, feast under desert stars, and heritage falconry shows.' },
      { name: 'Dubai Opera VIP Box & Michelin Fine Dining', desc: 'World-class performing arts from the royal box followed by dinner at At.mosphere on Level 122 of Burj Khalifa.' },
      { name: 'Gold & Diamond Private Vault Shopping Concierge', desc: 'Private consultations with master jewelers in Deira Gold Souk and custom diamond design experiences.' },
      { name: 'Supercar Track Day at Dubai Autodrome', desc: 'Drive Ferrari, Lamborghini, and McLaren supercars on FIA-sanctioned race circuits with professional drivers.' },
      { name: 'Bluewaters Island & Ain Dubai Panoramic Haven', desc: 'Contemporary seaside living at Caesar’s Bluewaters with direct bridge access to JBR beaches.' },
      { name: 'Deep Dive Dubai & Underwater Sunken City', desc: 'Explore the world’s deepest 60-meter diving pool containing an entire sunken underwater city with certified dive masters.' },
      { name: 'Al Seef Historic Creek & Dhow Dinner Cruise', desc: 'Step back in time at Dubai Creek’s wind-tower district and cruise on a luxury glass-enclosed traditional dhow.' },
      { name: 'Miracle Garden Floral Fantasy & Butterfly Park', desc: 'VIP guided golf cart access through 150 million blooming flowers arranged in castles and full-size aircraft.' },
      { name: 'Meydan Royal Horse Racing & VIP Enclosure', desc: 'Witness purebred Arabian horse racing from private royal terraces at the world-renowned Meydan Racecourse.' },
      { name: 'Aquaventure Waterpark Royal Cabana & Dolphin Swim', desc: 'Skip-the-line access to 105 slides and private shallow water swimming with Indo-Pacific bottlenose dolphins.' },
      { name: 'Ultra-Luxe Emirates Platinum Shopping & Spa', desc: 'Personal styling in Dubai Mall Fashion Avenue VIP lounges with private limousine transfers and caviar facials.' }
    ],
    basePrice: 38000,
    priceStep: 3800
  }
};

// Generic generator for other destinations ensuring rich, authentic, tailored naming
export function generatePackagesForDestinations(destinations) {
  const allPackages = [];

  destinations.forEach((dest) => {
    const blueprint = destinationPackageBlueprints[dest.slug];

    for (let i = 1; i <= 20; i++) {
      let packageName = '';
      let description = '';
      let hotelName = '';
      let price = 22000 + (i * 2400);
      let days = 4 + (i % 5);
      let nights = days - 1;

      if (blueprint) {
        const theme = blueprint.themes[(i - 1) % blueprint.themes.length];
        hotelName = blueprint.hotels[(i - 1) % blueprint.hotels.length];
        packageName = `${dest.name} ${theme.name}`;
        description = theme.desc;
        price = blueprint.basePrice + (i * blueprint.priceStep);
      } else {
        // High quality authentic tailored generation for other destinations
        const landmark = dest.places[(i - 1) % dest.places.length];
        const activity = dest.things[(i - 1) % dest.things.length];
        const foodItem = dest.food[(i - 1) % dest.food.length];
        
        const tierNames = [
          'Signature Luxury Escape', 'Royal Heritage & Wellness Haven', 'VIP Panoramic Retreat',
          'Private Yacht & Coastal Sanctuary', 'Bespoke Culture & Gourmet Tour', 'Exclusive Grand Palazzo Experience',
          'Alpine Summit & Chalet Haven', 'Golden Sunset & Beachfront Villa', 'Imperial Architecture & Fine Dining',
          'Romantic Honeymoon Hideaway', 'Adventure & Wilderness Expedition', 'Curated Historic Quarter Journey',
          'Five-Star Resort & Spa Sanctuary', 'Scenic Helicopter & Sky Suite Tour', 'Private Island & Lagoon Retreat',
          'Artisanal Culinary & Wine Trail', 'Royal Palace & Chauffeur Experience', 'Elite Eco-Luxe & Nature Lodge',
          'Panoramic Penthouse & Skyline Stay', 'The Ultimate Grand Connoisseur Odyssey'
        ];

        packageName = `${dest.name} ${tierNames[i - 1]}`;
        hotelName = `Grand ${dest.name} ${['Palace', 'Resort & Spa', 'Heritage Hotel', 'Alpine Lodge', 'Luxury Sanctuary', 'Royal Pavilion'][i % 6]}`;
        description = `Immerse in the pinnacle of ${dest.name} luxury featuring exclusive visits to ${landmark}, enjoyable ${activity.toLowerCase()}, and authentic gourmet experiences like ${foodItem}.`;
        price = 24000 + (i * 2600);
      }

      // Pick 2-3 images from destination gallery
      const img1 = dest.gallery[(i - 1) % dest.gallery.length];
      const img2 = dest.gallery[(i + 4) % dest.gallery.length];

      allPackages.push({
        destinationId: dest._id,
        destinationSlug: dest.slug,
        packageName,
        title: `The Ultimate ${dest.name} ${i > 10 ? 'VIP Platinum' : 'Signature'} Holiday`,
        description,
        price,
        days,
        nights,
        hotel: hotelName,
        images: [img1, img2, dest.heroImage],
        inclusions: [
          '5-Star Verified Luxury Accommodation',
          'Daily Gourmet Breakfast & Chef Special Dinners',
          'Private Airport VIP Sedan Transfers',
          'Fast-Track Sightseeing Passes & Concierge',
          'Complimentary Spa & Wellness Credit'
        ],
        roomOptions: [
          { type: dest.roomTypes[0]?.name || 'Presidential Villa', priceMultiplier: 1.8, features: ['Private Plunge Pool', 'Dedicated Butler', 'Top Floor View'] },
          { type: dest.roomTypes[1]?.name || 'Executive Suite', priceMultiplier: 1.35, features: ['Balcony Jacuzzi', 'Champagne on Arrival', 'Spacious Lounge'] },
          { type: dest.roomTypes[2]?.name || 'Deluxe Luxury Room', priceMultiplier: 1.0, features: ['King Bed', 'Marble Bathroom', 'Complimentary Minibar'] }
        ],
        rating: Number((4.7 + ((i * 3) % 4) * 0.1).toFixed(1))
      });
    }
  });

  return allPackages;
}
