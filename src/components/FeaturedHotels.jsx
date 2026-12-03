"use client";

import HotelCard from "./HotelCard";

const featuredHotels = [
  {
    id: 1,
    name: "The Grand Oasis",
    location: "Maldives",
    rating: "4.9",
    price: 850,
    image: "/images/hotel-1.png",
  },
  {
    id: 2,
    name: "Royal Azure",
    location: "Monaco",
    rating: "5.0",
    price: 1200,
    image: "/images/hotel-2.png",
  },
  {
    id: 3,
    name: "Golden Sands Resort",
    location: "Dubai",
    rating: "4.8",
    price: 950,
    image: "/images/hotel-3.png",
  },
];

export default function FeaturedHotels() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="hotels">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl text-gray-900 mb-4">Featured Stays</h2>
          <p className="text-purple-600/80 text-lg">
            Hand-picked selections from our premium collection, offering
            unmatched service and breathtaking architecture.
          </p>
        </div>
        <a 
          href="#" 
          className="text-purple-600 font-semibold flex items-center gap-2 hover:text-purple-800 transition group"
        >
          View all properties 
          <svg 
            className="w-5 h-5 transform group-hover:translate-x-1 transition" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}
