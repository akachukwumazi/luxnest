export const HOTELS = [
  {
    // HOTEL 1: THE GRAND OASIS
    id: "HTL-001",
    slug: "the-grand-oasis",
    name: "The Grand Oasis",

    location: "Maldives",
    address: "North Malé Atoll, Maldives",
    rating: "4.9",
    reviews: 214,

    price: 850,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-1.png",

    images: [
      "/images/hotels/grand-oasis/gallery-1.jpg",
      "/images/hotels/grand-oasis/gallery-2.jpg",
      "/images/hotels/grand-oasis/gallery-3.jpg",
      "/images/hotels/grand-oasis/gallery-4.jpg",
      "/images/hotels/grand-oasis/gallery-5.jpg",
    ],

    about: {
      short:
        "Beach villas that open straight onto the water, breakfast served on the deck, and the reef a short swim from your door.",

      full: `The Grand Oasis is a luxury beachfront retreat located in the beautiful Maldives, offering guests an unforgettable island experience.

Wake up to breathtaking ocean views, enjoy breakfast on your private villa deck, and explore the vibrant marine life surrounding the resort.

Designed for relaxation and exceptional hospitality, the resort combines elegant accommodation, beautiful natural surroundings and premium facilities to create a memorable stay.`
    },

    highlights: [
      "Private beachfront villas",
      "Direct access to crystal-clear waters",
      "Breakfast served on your private deck",
      "Beautiful coral reef nearby",
      "Luxury spa experience",
      "Peaceful island atmosphere",
    ],

    amenities: [
      "Free wifi",
      "Breakfast",
      "Pool",
      "Spa",
      "Airport pickup",
      "Restaurant",
      "Private Beach",
      "Room Service",
      "Bar",
      "Water Activities",
    ],

    checkIn: "3:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is prohibited indoors.",
    },

    nearbyAttractions: [
      { name: "Malé International Airport", distance: "25 km" },
      { name: "Local Marine Park", distance: "3 km" },
      { name: "Coral Reef", distance: "1 km" },
    ],
  },

  {
    // HOTEL 2: ROYAL AZURE
    id: "HTL-002",
    slug: "royal-azure",
    name: "Royal Azure",

    location: "Monaco",
    address: "Monte Carlo, Monaco",
    rating: "5.0",
    reviews: 168,

    price: 1200,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-2.png",

    images: [
      "/images/hotels/royal-azure/gallery-1.jpg",
      "/images/hotels/royal-azure/gallery-2.jpg",
      "/images/hotels/royal-azure/gallery-3.jpg",
      "/images/hotels/royal-azure/gallery-4.jpg",
      "/images/hotels/royal-azure/gallery-5.jpg",
    ],

    about: {
      short:
        "A harbour-side luxury hotel with elegant marble interiors, tall windows and beautiful views of Monaco's famous yachts.",

      full: `Royal Azure is an exclusive luxury hotel situated in the heart of Monte Carlo, offering an elegant setting for travellers seeking comfort and sophistication.

Its refined interiors, spacious accommodation and impressive harbour views create a memorable atmosphere. Guests can enjoy premium dining, rooftop relaxation and convenient access to Monaco's most celebrated attractions.

From personalised concierge services to luxurious guest facilities, Royal Azure brings together modern comfort and timeless European elegance.`
    },

    highlights: [
      "Beautiful harbour views",
      "Elegant marble interiors",
      "Rooftop dining and relaxation",
      "Personalised concierge services",
      "Luxury guest suites",
      "Close to Monte Carlo attractions",
    ],

    amenities: [
      "Free wifi",
      "Breakfast",
      "Rooftop bar",
      "Gym",
      "Valet parking",
      "Fine Dining",
      "Spa",
      "Room Service",
      "Concierge",
      "Swimming Pool",
    ],

    checkIn: "3:00 PM",
    checkOut: "12:00 PM",

    policies: {
      cancellation: "Free cancellation up to 72 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are allowed upon prior arrangement.",
      smoking: "Smoking is prohibited in indoor guest areas.",
    },

    nearbyAttractions: [
      { name: "Monte Carlo Casino", distance: "500 m" },
      { name: "Port Hercule", distance: "700 m" },
      { name: "Larvotto Beach", distance: "1.5 km" },
    ],
  },

  {
    // HOTEL 3: GOLDEN SANDS RESORT
    id: "HTL-003",
    slug: "golden-sands-resort",
    name: "Golden Sands Resort",

    location: "Dubai",
    address: "Jumeirah Beach, Dubai, United Arab Emirates",
    rating: "4.8",
    reviews: 302,

    price: 950,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-3.png",

    images: [
      "/images/hotels/golden-sands/gallery-1.jpg",
      "/images/hotels/golden-sands/gallery-2.jpg",
      "/images/hotels/golden-sands/gallery-3.jpg",
      "/images/hotels/golden-sands/gallery-4.jpg",
      "/images/hotels/golden-sands/gallery-5.jpg",
    ],

    about: {
      short:
        "A beachfront resort built around a stunning swimming pool, private beach, family activities and exceptional dining.",

      full: `Golden Sands Resort is a luxurious beachfront destination designed for families, couples and travellers looking for an unforgettable Dubai experience.

The resort features spacious accommodation, beautiful outdoor spaces and a long swimming pool surrounded by relaxing lounge areas. Guests can enjoy direct beach access, diverse dining experiences and activities designed for visitors of different ages.

With its combination of recreation, comfort and hospitality, Golden Sands offers a relaxing escape within the vibrant city of Dubai.`
    },

    highlights: [
      "Private beach access",
      "Large outdoor swimming pool",
      "Dedicated kids club",
      "Multiple dining experiences",
      "Family-friendly activities",
      "Luxury spa and wellness facilities",
    ],

    amenities: [
      "Free wifi",
      "Breakfast",
      "Private beach",
      "Kids club",
      "Shuttle",
      "Swimming Pool",
      "Restaurant",
      "Spa",
      "Fitness Centre",
      "Room Service",
    ],

    checkIn: "3:00 PM",
    checkOut: "12:00 PM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children of all ages are welcome. Family facilities are available.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is restricted to designated outdoor areas.",
    },

    nearbyAttractions: [
      { name: "Jumeirah Beach", distance: "500 m" },
      { name: "Burj Khalifa", distance: "8 km" },
      { name: "Dubai Mall", distance: "8.5 km" },
    ],
  },

  {
    // HOTEL 4: THE IMPERIAL PALACE
    id: "HTL-004",
    slug: "the-imperial-palace",
    name: "The Imperial Palace",

    location: "Paris, France",
    address: "Avenue des Champs-Élysées, Paris, France",
    rating: "4.9",
    reviews: 187,

    price: 1100,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-4.png",

    images: [
      "/images/hotels/imperial-palace/gallery-1.jpg",
      "/images/hotels/imperial-palace/gallery-2.jpg",
      "/images/hotels/imperial-palace/gallery-3.jpg",
      "/images/hotels/imperial-palace/gallery-4.jpg",
      "/images/hotels/imperial-palace/gallery-5.jpg",
    ],

    about: {
      short:
        "A sophisticated luxury retreat featuring timeless French architecture, elegant interiors and exceptional views of the city.",

      full: `The Imperial Palace brings classic French elegance together with modern luxury in one of Europe's most captivating cities.

Featuring beautifully designed interiors, refined accommodation and exceptional guest services, the hotel provides an elegant environment for both leisure and business travellers.

Guests can enjoy fine dining, relaxing spa experiences and convenient access to Parisian landmarks, shopping districts and cultural attractions.`
    },

    highlights: [
      "Elegant French architecture",
      "Luxury guest suites",
      "Fine dining experiences",
      "Premium spa facilities",
      "Personalised concierge services",
      "Convenient access to Paris attractions",
    ],

    amenities: [
      "Free wifi",
      "Breakfast",
      "Spa",
      "Fine dining",
      "Concierge",
      "Fitness Centre",
      "Room Service",
      "Bar",
      "Business Centre",
      "Airport Transfer",
    ],

    checkIn: "3:00 PM",
    checkOut: "12:00 PM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome.",
      pets: "Small pets are permitted upon request.",
      smoking: "Smoking is prohibited indoors.",
    },

    nearbyAttractions: [
      { name: "Arc de Triomphe", distance: "800 m" },
      { name: "Eiffel Tower", distance: "2.5 km" },
      { name: "Louvre Museum", distance: "3 km" },
    ],
  },

  {
    // HOTEL 5: EMERALD BAY HOTEL
    id: "HTL-005",
    slug: "emerald-bay-hotel",
    name: "Emerald Bay Hotel",

    location: "Bali, Indonesia",
    address: "Nusa Dua, Bali, Indonesia",
    rating: "4.7",
    reviews: 256,

    price: 680,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-5.png",

    images: [
      "/images/hotels/emerald-bay/gallery-1.jpg",
      "/images/hotels/emerald-bay/gallery-2.jpg",
      "/images/hotels/emerald-bay/gallery-3.jpg",
      "/images/hotels/emerald-bay/gallery-4.jpg",
      "/images/hotels/emerald-bay/gallery-5.jpg",
    ],

    about: {
      short:
        "A tropical escape surrounded by lush gardens, overlooking crystal-clear waters and offering a peaceful atmosphere.",

      full: `Emerald Bay Hotel is a tropical retreat surrounded by the natural beauty of Bali, offering guests a peaceful setting for relaxation and exploration.

The property combines tropical landscaping, comfortable accommodation and beautiful coastal scenery. Guests can spend their days enjoying the infinity pool, exploring nearby beaches or relaxing with wellness treatments at the hotel spa.

With warm hospitality and a relaxed atmosphere, Emerald Bay provides an inviting destination for couples, families and holiday travellers.`
    },

    highlights: [
      "Beautiful tropical gardens",
      "Infinity swimming pool",
      "Easy beach access",
      "Relaxing spa treatments",
      "Outdoor dining experiences",
      "Peaceful tropical surroundings",
    ],

    amenities: [
      "Free wifi",
      "Infinity pool",
      "Beach access",
      "Spa",
      "Restaurant",
      "Breakfast",
      "Garden",
      "Room Service",
      "Airport Transfer",
      "Bar",
    ],

    checkIn: "2:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome. Family accommodation is available.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is restricted to designated areas.",
    },

    nearbyAttractions: [
      { name: "Nusa Dua Beach", distance: "1 km" },
      { name: "Waterblow", distance: "2 km" },
      { name: "Garuda Wisnu Kencana Cultural Park", distance: "8 km" },
    ],
  },

  {
    // HOTEL 6: SKYLINE GRAND HOTEL
    id: "HTL-006",
    slug: "skyline-grand-hotel",
    name: "Skyline Grand Hotel",

    location: "New York, USA",
    address: "Midtown Manhattan, New York, USA",
    rating: "4.8",
    reviews: 341,

    price: 1050,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-1.png",

    images: [
      "/images/hotels/skyline-grand/gallery-1.jpg",
      "/images/hotels/skyline-grand/gallery-2.jpg",
      "/images/hotels/skyline-grand/gallery-3.jpg",
      "/images/hotels/skyline-grand/gallery-4.jpg",
      "/images/hotels/skyline-grand/gallery-5.jpg",
    ],

    about: {
      short:
        "An upscale city hotel with breathtaking skyline views, contemporary architecture and convenient access to major attractions.",

      full: `Skyline Grand Hotel offers a sophisticated urban experience in the heart of New York City.

Designed for travellers who appreciate modern comfort, the hotel features contemporary interiors, stylish guest rooms and impressive city views. Guests can unwind at the rooftop lounge, maintain their fitness routines or enjoy convenient access to the city's restaurants, shopping destinations and entertainment venues.

Whether visiting for business or leisure, Skyline Grand provides a comfortable base for discovering New York.`
    },

    highlights: [
      "Spectacular city skyline views",
      "Contemporary luxury interiors",
      "Rooftop lounge",
      "Modern fitness facilities",
      "Central city location",
      "Convenient access to attractions",
    ],

    amenities: [
      "Free wifi",
      "Rooftop lounge",
      "Gym",
      "Restaurant",
      "Room service",
      "Business Centre",
      "Concierge",
      "Bar",
      "Laundry Service",
      "Meeting Rooms",
    ],

    checkIn: "3:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are permitted in selected rooms upon request.",
      smoking: "Smoking is prohibited indoors.",
    },

    nearbyAttractions: [
      { name: "Times Square", distance: "800 m" },
      { name: "Central Park", distance: "1.5 km" },
      { name: "Rockefeller Center", distance: "1 km" },
    ],
  },

  {
    // HOTEL 7: THE ROYAL PALM
    id: "HTL-007",
    slug: "the-royal-palm",
    name: "The Royal Palm",

    location: "Cape Town, South Africa",
    address: "Camps Bay, Cape Town, South Africa",
    rating: "4.9",
    reviews: 193,

    price: 780,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-2.png",

    images: [
      "/images/hotels/royal-palm/gallery-1.jpg",
      "/images/hotels/royal-palm/gallery-2.jpg",
      "/images/hotels/royal-palm/gallery-3.jpg",
      "/images/hotels/royal-palm/gallery-4.jpg",
      "/images/hotels/royal-palm/gallery-5.jpg",
    ],

    about: {
      short:
        "A premium coastal property offering beautiful ocean views, carefully designed spaces and easy access to the city's finest attractions.",

      full: `The Royal Palm is a luxury coastal retreat offering an inviting combination of natural scenery, elegant accommodation and attentive hospitality.

Set against the beautiful backdrop of Cape Town, the property provides guests with opportunities to enjoy ocean views, relaxing outdoor spaces and easy access to the city's beaches and attractions.

From refreshing poolside moments to relaxing spa experiences, The Royal Palm offers a comfortable environment for travellers seeking a memorable coastal escape.`
    },

    highlights: [
      "Beautiful ocean views",
      "Elegant coastal accommodation",
      "Outdoor swimming pool",
      "Relaxing spa facilities",
      "Convenient beach access",
      "Personalised guest services",
    ],

    amenities: [
      "Free wifi",
      "Ocean view",
      "Swimming pool",
      "Spa",
      "Airport transfer",
      "Restaurant",
      "Breakfast",
      "Fitness Centre",
      "Bar",
      "Room Service",
    ],

    checkIn: "2:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is restricted to designated outdoor areas.",
    },

    nearbyAttractions: [
      { name: "Camps Bay Beach", distance: "500 m" },
      { name: "Table Mountain", distance: "4 km" },
      { name: "V&A Waterfront", distance: "7 km" },
    ],
  },

  {
    // HOTEL 8: CRYSTAL LAKE RESORT
    id: "HTL-008",
    slug: "crystal-lake-resort",
    name: "Crystal Lake Resort",

    location: "Switzerland",
    address: "Lake Lucerne, Switzerland",
    rating: "4.8",
    reviews: 225,

    price: 1350,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-3.png",

    images: [
      "/images/hotels/crystal-lake/gallery-1.jpg",
      "/images/hotels/crystal-lake/gallery-2.jpg",
      "/images/hotels/crystal-lake/gallery-3.jpg",
      "/images/hotels/crystal-lake/gallery-4.jpg",
      "/images/hotels/crystal-lake/gallery-5.jpg",
    ],

    about: {
      short:
        "A peaceful alpine resort overlooking a stunning mountain lake, combining natural beauty with exceptional hospitality.",

      full: `Crystal Lake Resort is an elegant alpine retreat surrounded by beautiful mountain scenery and tranquil lake views.

The resort offers a relaxing atmosphere where guests can enjoy spacious accommodation, indoor wellness facilities and breathtaking natural surroundings. Visitors can explore nearby mountain destinations, enjoy scenic outdoor activities or simply unwind while taking in the views.

Combining comfort, hospitality and the beauty of the Swiss landscape, Crystal Lake is an ideal destination for a peaceful getaway.`
    },

    highlights: [
      "Beautiful alpine mountain views",
      "Lake-facing accommodation",
      "Indoor heated swimming pool",
      "Premium spa facilities",
      "Scenic outdoor experiences",
      "Peaceful natural surroundings",
    ],

    amenities: [
      "Free wifi",
      "Mountain views",
      "Indoor pool",
      "Spa",
      "Restaurant",
      "Breakfast",
      "Fitness Centre",
      "Room Service",
      "Bar",
      "Outdoor Activities",
    ],

    checkIn: "3:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 72 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are permitted upon request.",
      smoking: "Smoking is prohibited indoors.",
    },

    nearbyAttractions: [
      { name: "Lake Lucerne", distance: "500 m" },
      { name: "Mount Pilatus", distance: "12 km" },
      { name: "Lucerne Old Town", distance: "5 km" },
    ],
  },

  {
    // HOTEL 9: THE CEDAR RESIDENCE
    id: "HTL-009",
    slug: "the-cedar-residence",
    name: "The Cedar Residence",

    location: "London, United Kingdom",
    address: "Kensington, London, United Kingdom",
    rating: "4.7",
    reviews: 174,

    price: 890,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-4.png",

    images: [
      "/images/hotels/cedar-residence/gallery-1.jpg",
      "/images/hotels/cedar-residence/gallery-2.jpg",
      "/images/hotels/cedar-residence/gallery-3.jpg",
      "/images/hotels/cedar-residence/gallery-4.jpg",
      "/images/hotels/cedar-residence/gallery-5.jpg",
    ],

    about: {
      short:
        "An elegant urban residence blending classic British architecture with modern luxury and personalised guest services.",

      full: `The Cedar Residence is a refined urban retreat that combines traditional British character with contemporary comfort.

Its thoughtfully designed interiors, welcoming atmosphere and premium guest services make it an appealing destination for visitors to London. Guests can enjoy comfortable accommodation, convenient facilities and easy access to the city's shopping districts, restaurants and cultural attractions.

Whether travelling for business or leisure, The Cedar Residence offers an elegant place to relax after exploring the city.`
    },

    highlights: [
      "Classic British architectural character",
      "Modern luxury accommodation",
      "Personalised concierge services",
      "Comfortable guest lounges",
      "Convenient shopping access",
      "Elegant dining experiences",
    ],

    amenities: [
      "Free wifi",
      "Breakfast",
      "Gym",
      "Bar",
      "Concierge",
      "Restaurant",
      "Room Service",
      "Business Centre",
      "Laundry Service",
      "Meeting Rooms",
    ],

    checkIn: "3:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is prohibited throughout indoor areas.",
    },

    nearbyAttractions: [
      { name: "Kensington Gardens", distance: "1 km" },
      { name: "Natural History Museum", distance: "1.5 km" },
      { name: "Royal Albert Hall", distance: "2 km" },
    ],
  },

  {
    // HOTEL 10: AZURE COAST RESORT
    id: "HTL-010",
    slug: "azure-coast-resort",
    name: "Azure Coast Resort",

    location: "Santorini, Greece",
    address: "Oia, Santorini, Greece",
    rating: "5.0",
    reviews: 289,

    price: 1450,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-5.png",

    images: [
      "/images/hotels/azure-coast/gallery-1.jpg",
      "/images/hotels/azure-coast/gallery-2.jpg",
      "/images/hotels/azure-coast/gallery-3.jpg",
      "/images/hotels/azure-coast/gallery-4.jpg",
      "/images/hotels/azure-coast/gallery-5.jpg",
    ],

    about: {
      short:
        "A beautiful cliffside resort featuring whitewashed architecture, spectacular sunset views and private outdoor relaxation spaces.",

      full: `Azure Coast Resort is a luxurious island destination overlooking the beautiful Aegean Sea in Santorini, Greece.

Inspired by the island's iconic architecture, the resort features elegant whitewashed spaces, private outdoor relaxation areas and impressive coastal views.

Guests can enjoy spectacular sunsets, refreshing infinity pool experiences and premium dining while discovering the charm and beauty of Santorini.`
    },

    highlights: [
      "Spectacular sunset views",
      "Beautiful cliffside architecture",
      "Private outdoor relaxation spaces",
      "Infinity swimming pool",
      "Luxury dining experiences",
      "Romantic island atmosphere",
    ],

    amenities: [
      "Free wifi",
      "Infinity pool",
      "Sea view",
      "Breakfast",
      "Spa",
      "Restaurant",
      "Bar",
      "Room Service",
      "Airport Transfer",
      "Private Terrace",
    ],

    checkIn: "3:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 72 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is restricted to designated outdoor areas.",
    },

    nearbyAttractions: [
      { name: "Oia Sunset Viewpoint", distance: "500 m" },
      { name: "Ammoudi Bay", distance: "1 km" },
      { name: "Fira Town", distance: "11 km" },
    ],
  },

  {
    // HOTEL 11: THE LAGOON RETREAT
    id: "HTL-011",
    slug: "the-lagoon-retreat",
    name: "The Lagoon Retreat",

    location: "Seychelles",
    address: "Mahé Island, Seychelles",
    rating: "4.8",
    reviews: 206,

    price: 990,
    currency: "USD",
    priceUnit: "per night",

    image: "/images/hotel-1.png",

    images: [
      "/images/hotels/lagoon-retreat/gallery-1.jpg",
      "/images/hotels/lagoon-retreat/gallery-2.jpg",
      "/images/hotels/lagoon-retreat/gallery-3.jpg",
      "/images/hotels/lagoon-retreat/gallery-4.jpg",
      "/images/hotels/lagoon-retreat/gallery-5.jpg",
    ],

    about: {
      short:
        "A secluded island retreat surrounded by turquoise waters, tropical greenery and pristine beaches, designed for complete relaxation.",

      full: `The Lagoon Retreat is a peaceful island escape surrounded by the natural beauty of the Seychelles.

With its tropical setting, beautiful coastal scenery and welcoming atmosphere, the retreat offers guests an opportunity to disconnect from everyday routines and enjoy a relaxing holiday.

Visitors can explore nearby beaches, enjoy water-based activities, experience premium dining and unwind with wellness treatments. The property combines island charm with modern comfort to create a memorable tropical getaway.`
    },

    highlights: [
      "Beautiful turquoise lagoon views",
      "Secluded tropical surroundings",
      "Private beach access",
      "Water sports and marine activities",
      "Luxury spa experiences",
      "Fine dining experiences",
    ],

    amenities: [
      "Free wifi",
      "Private beach",
      "Spa",
      "Water activities",
      "Fine dining",
      "Swimming Pool",
      "Breakfast",
      "Restaurant",
      "Airport Transfer",
      "Room Service",
    ],

    checkIn: "3:00 PM",
    checkOut: "11:00 AM",

    policies: {
      cancellation: "Free cancellation up to 48 hours before arrival.",
      children: "Children are welcome.",
      pets: "Pets are not allowed.",
      smoking: "Smoking is restricted to designated outdoor areas.",
    },

    nearbyAttractions: [
      { name: "Beau Vallon Beach", distance: "2 km" },
      { name: "Morne Seychellois National Park", distance: "8 km" },
      { name: "Victoria City Centre", distance: "5 km" },
    ],
  },
];